(function () {
  "use strict";

  var path = window.location.pathname; // contoh: "/firman"
  var segments = path.split("/").filter(Boolean);

  // Buang segmen terakhir bila berupa nama file (index.html, .htm, dll.)
  if (
    segments.length &&
    /\.[a-z0-9]{2,}$/i.test(segments[segments.length - 1])
  ) {
    segments.pop();
  }

  var name = segments.length
    ? decodeURIComponent(segments[segments.length - 1])
    : "";

  var greeting = name ? "Halo, " + name : "Halo, ";

  var welcomeEl = document.getElementById("welcome-screen");
  var textEl = document.getElementById("welcome-text");

  if (textEl) textEl.textContent = greeting;

  if (welcomeEl) {
    setTimeout(function () {
      welcomeEl.classList.add("is-hidden");
    }, 1000); // tampil 1 detik
  }
})();
