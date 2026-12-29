/* Pengganti kecil untuk fitur yang hanya ada saat halaman dibuka di dalam Claude.
   Di luar Claude: catatan disimpan di HP ini, unduhan CSV memakai unduhan biasa,
   dan mikrofon memakai pengenal suara bawaan Chrome (perlu internet).
   Fitur baca struk otomatis tidak tersedia di luar Claude. */
(function () {
  if (window.claude) return;

  function unduhan() {
    return {
      save: function (o) {
        return new Promise(function (ok, gagal) {
          try {
            var isi = o.data instanceof Blob ? o.data : new Blob([o.data], { type: 'text/csv;charset=utf-8' });
            var url = URL.createObjectURL(isi);
            var a = document.createElement('a');
            a.href = url; a.download = o.filename || 'unduhan.csv';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
            ok();
          } catch (e) { gagal(e); }
        });
      }
    };
  }

  function dikte() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    var fPartial = function () {}, fFinal = function () {}, fState = function () {};
    var rec = null;
    return {
      onPartial: function (f) { fPartial = f; },
      onFinal: function (f) { fFinal = f; },
      onState: function (f) { fState = f; },
      start: function () {
        return new Promise(function (ok, gagal) {
          try {
            rec = new SR();
            rec.lang = 'id-ID'; rec.interimResults = true; rec.continuous = true;
            var mulai = false;
            rec.onstart = function () { mulai = true; fState({ state: 'listening' }); ok(); };
            rec.onresult = function (ev) {
              var sementara = '';
              for (var i = ev.resultIndex; i < ev.results.length; i++) {
                var t = ev.results[i][0].transcript;
                if (ev.results[i].isFinal) fFinal({ text: t.trim() }); else sementara += t;
              }
              if (sementara) fPartial({ text: sementara.trim() });
            };
            rec.onerror = function (ev) { if (!mulai) gagal(ev.error || 'gagal'); };
            rec.onend = function () { fState({ state: 'idle' }); };
            rec.start();
          } catch (e) { gagal(e); }
        });
      },
      stop: function () { try { rec && rec.stop(); } catch (e) {} }
    };
  }

  window.claude = {
    use: function (nama) {
      if (nama === 'downloads') return Promise.resolve(unduhan());
      if (nama === 'dictation') return Promise.resolve(dikte());
      return Promise.resolve(null);
    }
  };
})();
