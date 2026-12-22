(() => {
  const panel = document.querySelector('#trade-request');
  const email = document.querySelector('.cacts a[href^="mailto:"]');
  const wa = document.querySelector('.cacts a[href^="https://wa.me/"]');
  if (!panel || !email || !wa) return;
  const original = [email.href, wa.href];
  const fields = [...panel.querySelectorAll('select,input')];
  function update() {
    if (!panel.open) {
      [email.href, wa.href] = original;
      return;
    }
    const body = fields.filter(f => f.value.trim()).map(f =>
      f.parentElement.firstChild.textContent + ': ' + f.value.trim()
    ).join('\r\n');
    email.href = original[0] + (original[0].includes('?') ? '&' : '?') + 'body=' + encodeURIComponent(body);
    wa.href = original[1].split('?')[0] + '?text=' + encodeURIComponent(body);
  }
  panel.addEventListener('toggle', update);
  panel.addEventListener('input', update);
  panel.addEventListener('change', update);
  panel.hidden = false;
  update();
})();
