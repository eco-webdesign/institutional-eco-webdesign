export async function loadText(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 16000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw Error(response.status + ' ' + url);
    const body = await response.text();
    if (!body.trim() || /^\s*</.test(body)) throw Error('Resposta inválida em ' + url);
    return body;
  } finally {
    clearTimeout(timer);
  }
}

export async function loadScene(url) {
  const data = JSON.parse(await loadText(url));
  if (data.version !== 1 || !data.shots?.length) throw Error('Roteiro de câmera inválido');
  return data;
}
