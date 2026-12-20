import { clamp } from '../lib/math.js';

export function gyro(target, signal) {
  const sensor = window.DeviceOrientationEvent;
  if (!sensor || !navigator.maxTouchPoints || !new URLSearchParams(location.search).has('gyro')) return;
  const button = document.createElement('button');
  button.textContent = 'Inclinação';
  button.type = 'button';
  button.setAttribute('aria-pressed','false');
  document.querySelector('.eco-actions')?.append(button);
  let initial;
  function tilt({ beta, gamma }) {
    if (beta == null || gamma == null) return;
    initial ??= beta;
    target.set(clamp(gamma/32,-1,1),clamp((initial-beta)/28,-1,1));
  }
  button.onclick = async () => {
    const enable = button.getAttribute('aria-pressed') === 'false';
    if (enable) {
      if (sensor.requestPermission && await sensor.requestPermission().catch(() => 'denied') !== 'granted') return;
      window.addEventListener('deviceorientation', tilt, { signal });
    } else {
      window.removeEventListener('deviceorientation',tilt);
      target.set(0,0);
      initial = undefined;
    }
    button.setAttribute('aria-pressed',String(enable));
  };
}
