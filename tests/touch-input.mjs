import { setTimeout as delay } from 'node:timers/promises';

export async function swipeUp(cdp) {
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart', touchPoints: [{ x: 180, y: 700 }],
  });
  for (let y = 670; y >= 280; y -= 30) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove', touchPoints: [{ x: 180, y }],
    });
    await delay(18);
  }
  await delay(90);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
