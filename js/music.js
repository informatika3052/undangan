/* ==========================================================================
   File: js/music.js
   Kontrol musik latar
   ========================================================================== */
(function () {
  "use strict";

  var audio = document.getElementById("bg-music");
  var toggle = document.getElementById("music-toggle");

  if (!audio || !toggle) return;

  var isPlaying = false;
  var hasError = false;

  function setState(on) {
    isPlaying = on;
    toggle.classList.toggle("is-playing", on);
    toggle.setAttribute("aria-pressed", String(on));
  }

  function play() {
    if (hasError) return;

    var promise = audio.play();

    if (promise && typeof promise.then === "function") {
      promise
        .then(function () {
          setState(true);
        })
        .catch(function () {
          // Autoplay diblokir browser / file belum tersedia
          setState(false);
        });
    } else {
      setState(true);
    }
  }

  function pause() {
    audio.pause();
    setState(false);
  }

  /* --- Klik tombol --- */
  toggle.addEventListener("click", function () {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  });

  /* --- Putar otomatis saat undangan dibuka --- */
  document.addEventListener("invitation:open", function () {
    play();
  });

  /* --- Tangani file musik yang tidak ada / gagal dimuat --- */
  audio.addEventListener("error", function () {
    hasError = true;
    toggle.hidden = true;
  });

  // Sebagian browser memicu error pada <source>, bukan pada <audio>
  var sources = audio.querySelectorAll("source");
  sources.forEach(function (src) {
    src.addEventListener("error", function () {
      hasError = true;
      toggle.hidden = true;
    });
  });

  /* --- Jeda saat tab tidak aktif, lanjut saat kembali --- */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (isPlaying) audio.pause();
    } else {
      if (isPlaying && !hasError) {
        var p = audio.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      }
    }
  });
})();
