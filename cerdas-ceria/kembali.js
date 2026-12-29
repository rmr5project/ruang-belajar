/* Cerdas Ceria di Ruang Belajar: mendaftarkan mode tanpa internet dan
   menambah tombol kecil di tepi kiri untuk kembali ke halaman Cerdas Ceria. */
(function () {
  var src = document.currentScript ? document.currentScript.src : location.href;
  var akar = new URL('../', src).href;          // folder utama Ruang Belajar
  var cerdas = new URL('./', src).href;         // folder cerdas-ceria/
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register(akar + 'sw.js', { scope: akar, updateViaCache: 'none' }).catch(function () {});
  }
  function pasang() {
    if (document.getElementById('cc-kembali')) return;
    var g = document.createElement('style');
    g.textContent =
      '#cc-kembali{position:fixed;left:0;top:46%;z-index:2147483000;width:26px;height:58px;' +
      'display:flex;align-items:center;justify-content:center;border:0;border-radius:0 14px 14px 0;' +
      'background:rgba(30,40,50,.55);color:#fff;padding:0;margin:0;cursor:pointer;text-decoration:none;' +
      'box-shadow:0 2px 8px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent;' +
      'padding-left:env(safe-area-inset-left)}' +
      '#cc-kembali svg{width:16px;height:16px;display:block}' +
      '@media print{#cc-kembali{display:none}}';
    document.head.appendChild(g);
    var a = document.createElement('a');
    a.id = 'cc-kembali'; a.href = cerdas;
    a.setAttribute('aria-label', 'Kembali ke Cerdas Ceria'); a.title = 'Kembali ke Cerdas Ceria';
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
    document.body.appendChild(a);
  }
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();
