export function sound(button, signal) {
  if (!window.AudioContext) { button.hidden = true; return; }
  let context, master, enabled = false;
  function update() {
    button.setAttribute('aria-pressed',String(enabled));
    button.setAttribute('aria-label',enabled ? 'Desligar som' : 'Ligar som');
    if (!master) return;
    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(enabled && !document.hidden ? .043 : 0,now,.24);
  }
  button.addEventListener('click', async () => {
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
      for (const frequency of [110,164.81,220.24,277.18,329.28]) {
        const tone = context.createOscillator();
        const drift = context.createOscillator();
        const depth = context.createGain();
        tone.frequency.value = frequency;
        drift.frequency.value = .04 + frequency/4000;
        depth.gain.value = 4;
        drift.connect(depth).connect(tone.detune);
        tone.connect(master);
        tone.start();
        drift.start();
      }
    }
    await context.resume();
    enabled = !enabled;
    update();
  },{ signal });
  document.addEventListener('visibilitychange',update,{ signal });
  signal.addEventListener('abort',() => context?.close(),{ once:true });
  update();
}
