/* ==========================================================================
   File: js/gallery.js
   Interaksi galeri foto
   ========================================================================== */
(function () {
  "use strict";

  var items = Array.prototype.slice.call(
    document.querySelectorAll(".gallery__item"),
  );

  if (!items.length) return;

  var lightbox = document.getElementById("lightbox");
  var imgEl = document.getElementById("lightbox-img");
  var captionEl = document.getElementById("lightbox-caption");
  var closeBtn = document.getElementById("lightbox-close");
  var prevBtn = document.getElementById("lightbox-prev");
  var nextBtn = document.getElementById("lightbox-next");

  if (!lightbox || !imgEl) return;

  var currentIndex = 0;
  var lastFocused = null;

  function show(index) {
    currentIndex = (index + items.length) % items.length;

    var item = items[currentIndex];
    var source = item.querySelector("img");

    if (!source) return;

    // Simpan elemen fokus sebelumnya hanya saat lightbox baru dibuka
    // (bukan saat navigasi prev/next — fokus akan selalu kembali ke tombol close)
    if (!lightbox.classList.contains("is-open")) {
      lastFocused = document.activeElement;
    }

    imgEl.src = source.src;
    imgEl.alt = source.alt || "";

    if (captionEl) {
      captionEl.textContent = item.dataset.caption || "";
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");

    if (closeBtn) closeBtn.focus();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");

    // Kembalikan fokus ke pemicu agar pengguna keyboard tidak "hilang"
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  /* --- Event listener --- */
  items.forEach(function (item, i) {
    item.addEventListener("click", function () {
      show(i);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (prevBtn)
    prevBtn.addEventListener("click", function () {
      show(currentIndex - 1);
    });
  if (nextBtn)
    nextBtn.addEventListener("click", function () {
      show(currentIndex + 1);
    });

  // Klik area gelap untuk menutup
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  // Navigasi keyboard
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      close();
    } else if (e.key === "ArrowRight") {
      show(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      show(currentIndex - 1);
    }
  });

  // Swipe sederhana untuk perangkat sentuh
  var touchStartX = 0;

  lightbox.addEventListener(
    "touchstart",
    function (e) {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  lightbox.addEventListener(
    "touchend",
    function (e) {
      var delta = e.changedTouches[0].screenX - touchStartX;

      if (Math.abs(delta) < 50) return;

      if (delta < 0) {
        show(currentIndex + 1);
      } else {
        show(currentIndex - 1);
      }
    },
    { passive: true },
  );
})();
