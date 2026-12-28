import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

// Approved master names are kept verbatim, including the double extensions.
const originals = {
  hero: '01-hero-coffee-beans.png',
  espresso: '01-hero-espresso.png.png',
  beans: '02-bean-macro.png',
  pour: '03-pourover-process.png',
  milk: '05-menu-milk-coffee.png',
  manual: '06-menu-manual-brew.png.jpeg',
  packaging: '07-roastery-packaging.png',
  interior: '08-coffee-bar-interior.png.jpeg',
  lifestyle: '09-coffee-bar-lifestyle.png',
};

const editorial = {
  brandedPouch: 'roastery-pouch-nareva.png',
  sharedCoffee: 'coffee-bar-sharing.png',
};

const slots = {
  heroWide: {
    master: 'hero', path: 'hero/hero-wide', crop: [0, 0, 1672, 941], focal: [.5, .88],
    widths: [640, 960, 1280, 1600, 1672], quality: [54, 79],
    alt: 'Biji kopi sangrai melayang di atas hamparan biji kopi.',
  },
  heroPortrait: {
    master: 'hero', path: 'hero/hero-portrait', crop: [1000, 0, 564, 941], focal: [.83, .88],
    widths: [320, 400, 500, 564], quality: [53, 78],
    alt: 'Biji kopi sangrai melayang di atas hamparan biji kopi.',
  },
  espressoMenu: {
    master: 'espresso', path: 'coffee/espresso-menu', crop: [450, 0, 1175, 940], focal: [.66, .63],
    widths: [384, 640, 768, 960, 1175], quality: [52, 78],
    alt: 'Espresso dalam cangkir keramik berwarna cokelat gelap.',
  },
  pourOver: {
    master: 'pour', path: 'philosophy/pourover-process', crop: [0, 0, 1536, 1024], focal: [.58, .54],
    widths: [384, 480, 768, 1024, 1200], quality: [51, 76],
    alt: 'Seduhan pour-over dengan aliran air dari ketel ke dripper keramik.',
  },
  milkCoffee: {
    master: 'milk', path: 'coffee/milk-coffee', crop: [122, 455, 880, 660], focal: [.52, .59],
    widths: [120, 192, 288, 384, 640, 880], quality: [52, 78],
    alt: 'Kopi susu dengan microfoam dan latte art sederhana.',
  },
  manualBrew: {
    master: 'manual', path: 'coffee/manual-brew', crop: [140, 80, 1590, 2120], focal: [.49, .62],
    widths: [120, 192, 288, 384, 480], quality: [52, 78],
    alt: 'Kopi filter dalam cangkir kaca dengan carafe di belakangnya.',
  },
  packaging: {
    master: 'brandedPouch', path: 'roastery/packaging', crop: [1, 1, 1400, 1120], focal: [.54, .50],
    widths: [384, 640, 768, 960, 1280, 1400], quality: [53, 79],
    alt: 'Konsep kemasan biji kopi Nareva dengan label oat pada pouch espresso.',
  },
  interior: {
    master: 'interior', path: 'experience/interior', crop: [0, 0, 2688, 1512], focal: [.54, .51],
    widths: [320, 480, 640, 960], quality: [50, 76],
    alt: 'Ilustrasi konsep interior coffee bar dengan meja kayu, batu, dan cahaya alami.',
  },
  lifestyle: {
    master: 'sharedCoffee', path: 'experience/lifestyle', crop: [0, 0, 1536, 1024], focal: [.50, .62],
    widths: [384, 480, 768, 1024, 1280, 1536], quality: [51, 77],
    alt: 'Ilustrasi dua teman berbagi secangkir kopi di meja dekat jendela.',
  },
};

const manifestPath = 'src/data/image-manifest.json';
const formats = ['avif', 'webp'];
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
const social = {
  src: '/social/nareva-coffee.jpg',
  width: 1200,
  height: 630,
  master: 'hero',
  crop: { left: 0, top: 58, width: 1672, height: 878 },
  alt: 'Wordmark Nareva Coffee di tengah biji kopi sangrai yang melayang.',
};

async function inspectOriginals() {
  const inventory = await readdir('assets-original', { withFileTypes: true });
  const images = inventory.filter((entry) => entry.isFile()).map((entry) => entry.name);
  if (images.length !== Object.keys(originals).length || images.some((name) => !Object.values(originals).includes(name))) {
    throw new Error('Inventaris master berbeda dari sembilan file yang disetujui.');
  }
  const paths = [
    ...Object.entries(originals).map(([key, name]) => [key, `assets-original/${name}`]),
    ...Object.entries(editorial).map(([key, name]) => [key, `assets-editorial/${name}`]),
  ];
  return Object.fromEntries(await Promise.all(paths.map(async ([key, path]) => {
    const buffer = await readFile(path);
    const { width, height, format, space, hasAlpha, hasProfile, orientation } = await sharp(buffer).metadata();
    if (!width || !height || !['png', 'jpeg'].includes(format) || (orientation && orientation !== 1)) {
      throw new Error(`Dimensi, format atau orientasi master tidak valid: ${path}`);
    }
    return [key, { path, width, height, format, space, hasAlpha, hasProfile, orientation: orientation ?? 1,
      bytes: buffer.length, sha256: digest(buffer) }];
  })));
}

const sources = await inspectOriginals();
const slotDetails = Object.fromEntries(Object.entries(slots).map(([key, slot]) => {
  const source = sources[slot.master];
  const [left, top, width, height] = slot.crop;
  if (left < 0 || top < 0 || width < 1 || height < 1 || left + width > source.width || top + height > source.height) {
    throw new Error(`Crop melampaui master: ${key}`);
  }
  return [key, { master: slot.master, alt: slot.alt, crop: { left, top, width, height }, focal: slot.focal,
    widths: [...new Set(slot.widths.map((candidate) => Math.min(candidate, width)))] }];
}));

async function verify(manifest) {
  if (JSON.stringify(sources) !== JSON.stringify(manifest.sources)) {
    throw new Error('Fingerprint master berbeda dari manifest gambar.');
  }
  const selected = [];
  for (const [key, { widths, ...details }] of Object.entries(slotDetails)) {
    const { variants, ...declared } = manifest.slots[key];
    if (JSON.stringify(declared) !== JSON.stringify(details) || variants.length !== widths.length * formats.length) {
      throw new Error(`Manifest crop atau varian tidak sesuai: ${key}`);
    }
    for (const format of formats) {
      for (const width of widths) {
        const variant = variants.find((entry) => entry.format === format && entry.width === width);
        const height = Math.round(width * details.crop.height / details.crop.width);
        if (!variant || variant.height !== height) throw new Error(`Ukuran varian tidak valid: ${key} ${width}`);
        const buffer = await readFile(`public${variant.src}`);
        const expected = `/images/${slots[key].path}-w${width}.${digest(buffer).slice(0, 10)}.${format}`;
        if (expected !== variant.src || buffer.length !== variant.bytes) {
          throw new Error(`Isi varian tidak sesuai manifest: ${variant.src}`);
        }
        const meta = await sharp(buffer).metadata();
        if (meta.width !== width || meta.height !== height || meta.format !== (format === 'avif' ? 'heif' : format)) {
          throw new Error(`Dimensi atau format varian tidak sesuai: ${variant.src}`);
        }
        selected.push(variant);
      }
    }
  }
  const output = (await readdir('public/images', { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile());
  if (output.length !== selected.length) throw new Error('Ada aset turunan yang tidak terdaftar.');
  const card = await readFile(`public${social.src}`);
  const { format, width, height } = await sharp(card).metadata();
  if (format !== 'jpeg' || width !== social.width || height !== social.height ||
      JSON.stringify({ ...social, bytes: card.length, sha256: digest(card) }) !== JSON.stringify(manifest.social)) {
    throw new Error('Kartu sosial tidak sesuai manifest.');
  }
  console.log(`${Object.keys(sources).length} master utuh, ${selected.length} varian tervalidasi (${selected.reduce((sum, variant) => sum + variant.bytes, 0)} byte).`);
}

async function generateSocial() {
  const photo = await sharp(sources[social.master].path).extract(social.crop)
    .resize(social.width, social.height, { fit: 'fill' }).toColourspace('srgb').toBuffer();
  const logo = await sharp('public/brand/wordmark-light.svg', { density: 144 }).resize({ width: 350 }).png().toBuffer();
  const card = await sharp(photo).composite([{ input: logo, gravity: 'centre' }])
    .jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  await mkdir('public/social', { recursive: true });
  await writeFile(`public${social.src}`, card);
  return { ...social, bytes: card.length, sha256: digest(card) };
}

async function generate() {
  const result = {};
  for (const [key, { widths, ...details }] of Object.entries(slotDetails)) {
    const slot = slots[key];
    const variants = [];
    const folder = `public/images/${dirname(slot.path)}`;
    await mkdir(folder, { recursive: true });
    for (const width of widths) {
      const height = Math.round(width * details.crop.height / details.crop.width);
      const resized = sharp(sources[slot.master].path, { failOn: 'warning' })
        .extract(details.crop).toColourspace('srgb').resize(width, height, { fit: 'fill', withoutEnlargement: true });
      for (const [index, format] of formats.entries()) {
        const buffer = await resized.clone().toFormat(format, { quality: slot.quality[index], effort: 5 }).toBuffer();
        const src = `/images/${slot.path}-w${width}.${digest(buffer).slice(0, 10)}.${format}`;
        await writeFile(`public${src}`, buffer);
        variants.push({ src, format, width, height, bytes: buffer.length });
      }
    }
    result[key] = { ...details, variants };
  }
  if (JSON.stringify(await inspectOriginals()) !== JSON.stringify(sources)) {
    throw new Error('Master berubah selama optimasi.');
  }
  const manifest = { sources, slots: result, social: await generateSocial() };
  const active = new Set(Object.values(result).flatMap(({ variants }) => variants.map(({ src }) => `public${src}`)));
  const files = await readdir('public/images', { recursive: true, withFileTypes: true });
  for (const entry of files) {
    if (!entry.isFile() || !/-w\d+\.[0-9a-f]{10}\.(?:avif|webp)$/.test(entry.name)) continue;
    const file = `${entry.parentPath}/${entry.name}`.replaceAll('\\', '/');
    if (!active.has(file)) await unlink(file);
  }
  await mkdir(dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await verify(manifest);
}

if (process.argv.includes('--verify')) {
  await verify(JSON.parse(await readFile(manifestPath, 'utf8')));
} else {
  await generate();
}
