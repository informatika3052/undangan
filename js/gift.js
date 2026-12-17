/* ==========================================================================
   File: js/gift.js
   Informasi dan interaksi hadiah
   ========================================================================== */
(function () {
  "use strict";

  var buttons = document.querySelectorAll("[data-copy]");

  if (!buttons.length) return;

  /* ----------------------------------------------------------------------
     Salin teks ke clipboard (dengan fallback)
     ---------------------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard
        .writeText(text)
        .then(function () {
          return true;
        })
        .catch(function () {
          return fallbackCopy(text);
        });
    }

    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.select();

    var ok = false;

    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }

    document.body.removeChild(textarea);

    return ok;
  }

  /* ----------------------------------------------------------------------
     Handler tombol salin
     ---------------------------------------------------------------------- */
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.dataset.copy || "";

      if (!value) return;

      copyText(value).then(function (ok) {
        if (typeof window.showToast === "function") {
          window.showToast(
            ok
              ? "Nomor berhasil disalin ✓"
              : "Gagal menyalin, silakan salin manual",
          );
        }

        if (ok) {
          var originalText = btn.textContent;
          btn.textContent = "Tersalin ✓";

          setTimeout(function () {
            btn.textContent = originalText;
          }, 1800);
        }
      });
    });
  });
})();
