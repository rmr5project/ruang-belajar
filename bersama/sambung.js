/* Dipasang di setiap platform: mendaftarkan mode offline dan
   menambah tombol kecil di tepi kiri untuk kembali ke beranda. */
(function () {
  var akar = new URL('../', document.currentScript ? document.currentScript.src : location.href).href;

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register(akar + 'sw.js', { scope: akar, updateViaCache: 'none' }).catch(function () {});
  }

  function pasangTombol() {
    if (document.getElementById('rb-beranda')) return;
    var gaya = document.createElement('style');
    gaya.textContent =
      '#rb-beranda{position:fixed;left:0;top:46%;z-index:2147483000;width:26px;height:58px;' +
      'display:flex;align-items:center;justify-content:center;border:0;border-radius:0 14px 14px 0;' +
      'background:rgba(30,40,50,.55);color:#fff;padding:0;margin:0;cursor:pointer;' +
      'box-shadow:0 2px 8px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent;' +
      'padding-left:env(safe-area-inset-left);transition:width .15s,background .15s}' +
      '#rb-beranda:hover,#rb-beranda:focus-visible{width:34px;background:rgba(30,40,50,.8);outline:none}' +
      '#rb-beranda svg{width:16px;height:16px;display:block}' +
      '@media print{#rb-beranda{display:none}}';
    document.head.appendChild(gaya);
    var a = document.createElement('a');
    a.id = 'rb-beranda';
    a.href = akar;
    a.setAttribute('aria-label', 'Kembali ke beranda');
    a.title = 'Kembali ke beranda';
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/>' +
      '<path d="M5 10v10h5v-6h4v6h5V10"/></svg>';
    document.body.appendChild(a);
  }
  if (document.body) pasangTombol();
  else document.addEventListener('DOMContentLoaded', pasangTombol);
})();
