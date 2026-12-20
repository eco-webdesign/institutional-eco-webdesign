export function credits(button) {
  const dialog = document.createElement('dialog');
  dialog.className = 'eco-credits';
  dialog.setAttribute('aria-label','Créditos');
  const title = document.createElement('h2');
  title.textContent = 'Créditos';
  dialog.append(title);
  for (const p of document.querySelectorAll('.credits p')) dialog.append(p.cloneNode(true));
  const close = document.createElement('button');
  close.textContent = 'Fechar';
  close.onclick = () => dialog.close();
  dialog.append(close);
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  document.body.append(dialog);
  button.onclick = () => dialog.showModal();
}
