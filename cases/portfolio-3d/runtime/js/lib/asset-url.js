export function assetBase() {
  const configured = window.ECO_ASSET_BASE || document.querySelector('meta[name="eco-asset-base"]')?.content || '/';
  return new URL(configured === '.' || configured === './' ? '/' : configured.replace(/\/?$/, '/'), location.href);
}

export function assetUrl(file) {
  return new URL(file, assetBase()).href;
}
