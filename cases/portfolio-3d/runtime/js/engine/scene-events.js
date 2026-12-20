export function announce(phase, project, extra = {}) {
  const detail = Object.freeze({ project:project.id, path:project.path, ...extra });
  document.dispatchEvent(new CustomEvent('eco:' + phase,{ detail }));
}
