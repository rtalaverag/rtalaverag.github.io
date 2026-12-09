(function () {
  function text(sel) { var el = document.querySelector(sel); return el ? el.textContent.trim() : ""; }
  function copy(str) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(str);
    return new Promise(function (ok) {
      var t = document.createElement("textarea");
      t.value = str; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch (e) {}
      t.remove(); ok();
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-copy], button[data-download]");
    if (!b) return;
    if (b.dataset.copy) {
      var old = b.textContent;
      copy(text(b.dataset.copy)).then(function () {
        b.textContent = b.dataset.done || "OK";
        setTimeout(function () { b.textContent = old; }, 1600);
      });
    } else {
      var url = URL.createObjectURL(new Blob([text(b.dataset.download) + "\n"], { type: "text/plain" }));
      var a = document.createElement("a");
      a.href = url; a.download = b.dataset.name || "cita.bib";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }
  });
})();
