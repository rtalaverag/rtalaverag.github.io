// Monta el enlace mailto en el navegador para que la dirección no aparezca en el HTML.
document.querySelectorAll('a.obf-mail').forEach(function (a) {
  a.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d;
});
