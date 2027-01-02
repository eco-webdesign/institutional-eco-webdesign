import { PROJECTS, projectIdFromPath, nextProjectId, prevProjectId, projectPath } from '../projects.js';
import { goTo, holdScroll } from './smooth-scroll.js';
import { announce } from '../engine/scene-events.js';
import { reduced } from '../lib/reduced-motion.js';

export function routes(apply, cover, signal, layer) {
  const html = document.documentElement;
  history.scrollRestoration = 'manual';
  let id = projectIdFromPath(), transaction, active = false, readyAt = 0;
  let settleUntil = 0, swapped = false, lastInput = 0, unlockTimer, savedY = 0, pendingDir = 0;
  let commitTimer, reverseHold = 0;
  const modal = () => !!document.querySelector('dialog[open]');
  const canMove = () => active && !transaction && !modal() && performance.now() > readyAt;
  let placement;
  function pinHero() {
    cancelAnimationFrame(placement);
    goTo(0, true);
    const pin = () => goTo(0, true);
    placement = requestAnimationFrame(() => {
      pin();
      placement = requestAnimationFrame(pin);
    });
    setTimeout(pin, 120);
  }
  function lockTravel() {
    holdScroll(true);
    html.classList.add('eco-changing', 'eco-route-lock');
    lastInput = performance.now();
  }
  function releaseCover() {
    html.style.removeProperty('--route-visibility');
    const smoke = document.querySelector('[data-smoke-cover]');
    if (smoke) smoke.style.opacity = '0';
  }
  function armUnlock() {
    clearTimeout(unlockTimer);
    const now = performance.now();
    const hard = settleUntil + 240;
    const quietAt = lastInput + 800;
    const target = Math.min(hard, Math.max(settleUntil, quietAt));
    const wait = Math.max(40, target - now);
    unlockTimer = setTimeout(() => {
      if (transaction) return armUnlock();
      const t = performance.now();
      if (t < settleUntil) return armUnlock();
      if (t < settleUntil + 240 && t - lastInput < 800) return armUnlock();
      if (swapped) pinHero();
      holdScroll(false);
      html.classList.remove('eco-route-lock');
    }, wait);
  }
  function commit(next, continuous = false) {
    id = next;
    apply(PROJECTS[id], continuous);
    pinHero();
    document.querySelector('.hero')?.focus({ preventScroll: true });
    announce('projeto', PROJECTS[id]);
    readyAt = performance.now() + 1800;
    settleUntil = performance.now() + 1800;
    lastY = 0;
    reverseHold = 0;
    html.classList.remove('eco-ahead-back');
  }
  function cancelCommit() {
    clearTimeout(commitTimer);
    commitTimer = null;
  }
  function scheduleCommit(next) {
    if (!next || commitTimer || transaction) return;
    const wait = reduced() ? 0 : 280;
    commitTimer = setTimeout(() => {
      commitTimer = null;
      if (layer && layer.dir > 0 && layer.forward < 0.96) return;
      swap(next);
    }, wait);
  }
  async function swap(next) {
    if (!next || next === id || !active || transaction || modal()) return;
    cancelCommit();
    const task = new AbortController();
    transaction = task;
    swapped = false;
    pendingDir = PROJECTS[next] && nextProjectId(id) === next ? 1 : -1;
    savedY = scrollY;
    lockTravel();
    try {
      goTo(scrollY, true);
      if (!await cover(true, task.signal) || task.signal.aborted) {
        const restore = new AbortController();
        await cover(false, restore.signal);
        releaseCover();
        goTo(savedY, true);
        return;
      }
      const dest = projectPath(next);
      if (dest) history.pushState({ project: next }, '', dest.includes('?') ? dest : dest + location.search);
      swapped = true;
      commit(next, false);
      await cover(false, task.signal);
      pinHero();
    } finally {
      if (task === transaction) {
        transaction = null;
        pendingDir = 0;
        html.classList.remove('eco-changing');
        if (!swapped) goTo(savedY, true);
        else pinHero();
        armUnlock();
      }
    }
  }
  function historyChanged() {
    transaction?.abort();
    transaction = null;
    pendingDir = 0;
    cancelCommit();
    lockTravel();
    releaseCover();
    const next = projectIdFromPath();
    if (active) {
      swapped = true;
      commit(next, false);
      layer?.prepare(next);
    } else id = next;
    html.classList.remove('eco-changing');
    armUnlock();
  }
  window.addEventListener('popstate', historyChanged, { signal });
  window.addEventListener('pageshow', e => { if (e.persisted && projectIdFromPath() !== id) historyChanged(); }, { signal });
  let lastY = scrollY, width = innerWidth, height = innerHeight, resizedAt = -Infinity;
  const atEnd = () => scrollY > 0 && scrollY + innerHeight >= html.scrollHeight - 3;
  function resize() {
    width = innerWidth;
    height = innerHeight;
    lastY = scrollY;
    resizedAt = performance.now();
  }
  function advance() {
    if (performance.now() < settleUntil) return;
    if (html.classList.contains('eco-route-lock')) return;
    if (!canMove() || !atEnd()) return;
    const next = nextProjectId(id);
    if (!next) return;
    if (reduced() || (layer && layer.forward >= 0.96)) scheduleCommit(next);
  }
  function beginReverse() {
    const prev = prevProjectId(id);
    if (!prev || !canMove() || scrollY > 0) return false;
    html.classList.add('eco-ahead-back');
    layer?.showBack(id);
    reverseHold = Math.min(1, reverseHold + (reduced() ? 1 : 0.22));
    layer?.setBack(reverseHold);
    if (reverseHold >= 0.98) swap(prev);
    return true;
  }
  function retreatReverse() {
    if (!html.classList.contains('eco-ahead-back')) return;
    reverseHold = Math.max(0, reverseHold - 0.34);
    layer?.setBack(reverseHold);
    if (reverseHold <= 0.02) {
      reverseHold = 0;
      html.classList.remove('eco-ahead-back');
      layer?.prepare(id);
    }
  }
  window.addEventListener('resize', resize, { passive: true, signal });
  window.addEventListener('scroll', () => {
    if (html.classList.contains('eco-route-lock') && swapped) {
      if (scrollY !== 0) goTo(0, true);
      return;
    }
    if (innerWidth !== width || innerHeight !== height) return resize();
    const down = scrollY > lastY;
    lastY = scrollY;
    if (layer && layer.dir > 0 && layer.forward < 0.9) cancelCommit();
    if (down && performance.now() - resizedAt > 180) advance();
  }, { passive: true, signal });
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || modal() || event.ctrlKey || event.metaKey || event.altKey) return;
    lastInput = performance.now();
    if (html.classList.contains('eco-route-lock') || transaction) {
      event.preventDefault();
      return;
    }
    if (['End', 'ArrowDown', 'PageDown'].includes(event.key)) advance();
    if (['Home', 'ArrowUp', 'PageUp'].includes(event.key) && scrollY <= 0) beginReverse();
  }, { signal });
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || modal()) return;
    lastInput = performance.now();
    if (transaction && !swapped && ((pendingDir > 0 && event.deltaY < -2) || (pendingDir < 0 && event.deltaY > 2))) {
      event.preventDefault();
      transaction.abort();
      return;
    }
    if (transaction || html.classList.contains('eco-route-lock') || performance.now() < settleUntil) {
      event.preventDefault();
      return;
    }
    if (event.deltaY < -2 && html.classList.contains('eco-preview') && layer?.dir > 0) cancelCommit();
    if (event.deltaY > 0 && atEnd() && nextProjectId(id)) {
      event.preventDefault();
      if (layer && layer.forward < 0.96 && !reduced()) {
        goTo(html.scrollHeight, false);
        return;
      }
      advance();
      return;
    }
    if (canMove() && scrollY <= 0 && event.deltaY < -2 && prevProjectId(id)) {
      event.preventDefault();
      beginReverse();
      return;
    }
    if (event.deltaY > 2 && html.classList.contains('eco-ahead-back')) {
      event.preventDefault();
      retreatReverse();
    }
  }, { passive: false, capture: true, signal });
  window.addEventListener('touchmove', event => {
    lastInput = performance.now();
    if (transaction && !swapped && invertTouch != null) {
      const dy = event.touches[0].clientY - invertTouch;
      if ((pendingDir > 0 && dy > 36) || (pendingDir < 0 && dy < -36)) {
        transaction.abort();
      }
    }
    if (!html.classList.contains('eco-route-lock') && !transaction) return;
    if (event.cancelable) event.preventDefault();
  }, { passive: false, signal });
  signal.addEventListener('abort', () => {
    transaction?.abort();
    cancelCommit();
    cancelAnimationFrame(placement);
    clearTimeout(unlockTimer);
    holdScroll(false);
  }, { once: true });
  let touch, invertTouch;
  window.addEventListener('touchstart', e => {
    lastInput = performance.now();
    invertTouch = e.touches[0].clientY;
    if (html.classList.contains('eco-route-lock') || transaction) {
      touch = null;
      return;
    }
    touch = scrollY <= 0 || atEnd() ? e.touches[0].clientY : null;
  }, { passive: true, signal });
  window.addEventListener('touchend', e => {
    lastInput = performance.now();
    const dy = invertTouch == null ? 0 : e.changedTouches[0].clientY - invertTouch;
    invertTouch = null;
    if (transaction && !swapped && ((pendingDir > 0 && dy > 36) || (pendingDir < 0 && dy < -36))) {
      transaction.abort();
      touch = null;
      return;
    }
    if (html.classList.contains('eco-route-lock') || transaction || touch == null) {
      touch = null;
      return;
    }
    if (touch !== null && e.changedTouches[0].clientY < touch - 36) advance();
    if (canMove() && scrollY <= 0 && touch != null && e.changedTouches[0].clientY - touch > 78) beginReverse();
    if (html.classList.contains('eco-ahead-back') && dy < -36) retreatReverse();
    touch = null;
  }, { passive: true, signal });
  return {
    swap,
    advance,
    start() {
      active = true;
      id = projectIdFromPath();
      const path = projectPath(id);
      const current = String(location.pathname || '/').replace(/\/+$/, '') || '/';
      if (path && current !== path && !path.includes('?')) history.replaceState({ project: id }, '', path + location.search + location.hash);
      else if (path && path.includes('?') && location.pathname + location.search !== path) history.replaceState({ project: id }, '', path);
      swapped = false;
      commit(id, false);
      layer?.prepare(id);
      holdScroll(false);
      html.classList.remove('eco-route-lock', 'eco-changing');
    }
  };
}
