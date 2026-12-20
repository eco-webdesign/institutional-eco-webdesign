/** Base dos arquivos. No Interago, a página define window.ECO_ASSET_BASE. */
export function baseArquivo() {
  const meta = document.querySelector('meta[name="eco-asset-base"]');
  const raw = window.ECO_ASSET_BASE || meta?.content || '/';
  if (raw === './' || raw === '.') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function urlArquivo(caminho) {
  if (!caminho) return '';
  if (/^https?:\/\//.test(caminho) || caminho.startsWith('/')) return caminho;
  return baseArquivo() + caminho.replace(/^\.\//, '');
}
