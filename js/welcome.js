(function () {
  "use strict";

  var path = window.location.pathname; // contoh: "/firman"
  var segments = path.split("/").filter(Boolean); // ["firman"]
  var name = segments[0] ? decodeURIComponent(segments[0]) : "";

  var greeting = name ? "Halo  " + name : "Halo ";

  var welcomeEl = document.getElementById("welcome-screen");
  var textEl = document.getElementById("welcome-text");

  if (textEl) textEl.textContent = greeting;

  // Tampilkan sebentar, lalu pudar agar konten utama terlihat
  if (welcomeEl) {
    setTimeout(function () {
      welcomeEl.classList.add("is-hidden");
    }, 1800); // lama tampil 1,8 detik — silakan disesuaikan
  }
})();
