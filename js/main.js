/* ==========================================================================
   File: js/main.js
   Inisialisasi utama halaman undangan
   ========================================================================== */
(function () {
  "use strict";

  var cover = document.getElementById("cover");
  var invitation = document.getElementById("invitation");
  var openBtn = document.getElementById("open-invitation");
  var yearEl = document.getElementById("year");

  /* ----------------------------------------------------------------------
     Toast global (dipakai rsvp.js & gift.js)
     ---------------------------------------------------------------------- */
  var toastTimer = null;

  window.showToast = function (message) {
    var toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  };

  /* ----------------------------------------------------------------------
     Buka undangan
     ---------------------------------------------------------------------- */
  function openInvitation() {
    if (!cover || !invitation) return;

    cover.classList.add("is-hidden");
    invitation.hidden = false;
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);

    // Beri tahu modul lain (music.js) bahwa undangan dibuka
    document.dispatchEvent(new CustomEvent("invitation:open"));

    // Bersihkan cover dari alur render setelah transisi selesai
    setTimeout(function () {
      cover.style.display = "none";
    }, 900);
  }

  if (openBtn) {
    openBtn.addEventListener("click", openInvitation);
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback browser lama
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ----------------------------------------------------------------------
     Tahun otomatis di footer
     ---------------------------------------------------------------------- */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------------------
     Tutup lightbox dengan tombol Escape sudah ditangani gallery.js
     ---------------------------------------------------------------------- */
})();
