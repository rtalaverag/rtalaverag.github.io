// Filtro por línea de investigación. Sin JavaScript se muestra la lista completa.
(function () {
  var bar = document.querySelector('.line-filter');
  if (!bar) return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  function apply(line) {
    if (!buttons.some(function (b) { return b.dataset.line === line; })) line = '';
    document.querySelectorAll('li[data-lines]').forEach(function (li) {
      li.hidden = !!line && li.dataset.lines.split(' ').indexOf(line) === -1;
    });
    document.querySelectorAll('.filter-group').forEach(function (g) {
      g.hidden = !g.querySelector('li[data-lines]:not([hidden])');
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.line === line)); });
    return line;
  }
  // Oculta las líneas sin ningún elemento en esta página.
  buttons = buttons.filter(function (b) {
    var used = !b.dataset.line || !!document.querySelector('li[data-lines~="' + b.dataset.line + '"]');
    b.hidden = !used;
    return used;
  });
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var line = apply(b.dataset.line);
      history.replaceState(null, '', line ? '?linea=' + line : location.pathname);
    });
  });
  bar.hidden = false;
  apply(new URLSearchParams(location.search).get('linea') || '');
})();
