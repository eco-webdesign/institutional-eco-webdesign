import { clamp, smooth } from '../lib/math.js';

import { easeWheel } from './smooth-scroll.js';

export function scrollState(root, tail, fade, indicator, signal, layer) {
  const lunar = () => document.body.classList.contains('is-rock-scene');
  easeWheel(lunar,signal);
  let travel = 0, dissolve = 0, seconds = 0, speed = 0, previous, wasPreview = false;
  return (specs, motion, dt) => {
    const rock = lunar();
    const project = document.documentElement.dataset.project;
    if (previous !== project) {
      previous = project;
      seconds = wasPreview ? 6 : 0;
      travel = dissolve = speed = 0;
    }
    seconds = motion ? seconds+dt : 6;
    const vh = innerHeight;
    const rect = root.getBoundingClientRect();
    const start = rect.top+scrollY;
    const raw = scrollY/vh;
    const response = motion ? 1-Math.exp(-dt/.35) : 1;
    travel += (clamp(raw/.75)-travel)*response;
    const shift = (clamp(raw/3)-dissolve)*response;
    speed += (clamp(Math.abs(shift)/Math.max(.001,.6*dt))-speed)*(1-Math.exp(-dt/.25));
    dissolve += shift;
    const approach = rock ? travel : clamp(scrollY/Math.max(1,start-.55*vh));
    const track = tail.getBoundingClientRect();
    const hasNext = !!tail.dataset.next;
    const reveal = clamp((vh-track.top)/Math.max(track.height,1));
    const specExit = specs.specs ? clamp(1-specs.specFade) : 0;
    const preview = hasNext && motion && (reveal>0 || specExit>.04);
    const returning = smooth(vh-track.top,.12*vh,.98*vh);
    const back = hasNext && motion ? Math.max(smooth(reveal,.08,1), specExit) : returning;
    wasPreview = preview;
    if (layer) {
      const html = document.documentElement;
      const busy = html.classList.contains('eco-changing') || html.classList.contains('eco-arriving');
      const reverse = html.classList.contains('eco-ahead-back');
      if (!busy && !reverse) layer.set(hasNext ? (motion ? reveal : (reveal > .5 ? 1 : 0)) : 0);
    } else document.documentElement.classList.toggle('eco-preview',preview);
    const heroOpacity = rock ? smooth(seconds,1.3,2.05)*(1-clamp(scrollY/140)) : 1-smooth(approach,0,.33);
    fade(preview ? smooth(reveal,.54,.94) : heroOpacity);
    const poytara = rock && project === 'poytara' && !preview;
    document.documentElement.classList.toggle('eco-poytara-intro',poytara && rect.top >= vh);
    indicator(rock ? scrollY/440 : approach,seconds,poytara);
    const curtain = rock ? clamp((dissolve-.21)/.29) : smooth(approach,.54,1);
    const studio = specs.specs && specs.specFade > 0;
    const cover = preview ? 0 : studio ? 1-specs.specFade : (curtain>.999 ? 1 : curtain)*(1-back);
    const visible = rock || cover < .999 || rect.top >= .52*vh;
    document.documentElement.classList.toggle('eco-reading',!visible);
    root.style.setProperty('--case-opacity',String(1-Math.max(specs.specFade,back)));
    tail.style.setProperty('--return-opacity',String(back));
    return { ...specs,page:raw,preview,reveal,specs:studio, motion,visible,cover,speed,
      portrait:innerWidth/vh < 1.04 || (innerWidth <= 760 && innerWidth/vh < 1.2),
      progress:motion && !preview ? approach*(1-back) : 0 };
  };
}
