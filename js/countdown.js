/* ==========================================================================
   File: js/countdown.js
   Logika hitung mundur acara
   ========================================================================== */
(function () {
  "use strict";

  var root = document.getElementById("countdown");
  if (!root) return;

  var targetStr = root.dataset.target || "2027-01-10T11:00:00+07:00";
  var targetTime = new Date(targetStr).getTime();

  var el = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    minutes: document.getElementById("cd-minutes"),
    seconds: document.getElementById("cd-seconds"),
  };

  var noteEl = document.getElementById("cd-note");
  var timer = null;
  var isDone = false;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function render() {
    var now = Date.now();
    var diff = targetTime - now;

    if (isNaN(targetTime)) {
      if (noteEl) noteEl.textContent = "Tanggal acara belum diatur.";
      isDone = true;
      stop();
      return;
    }

    if (diff <= 0) {
      if (el.days) el.days.textContent = "00";
      if (el.hours) el.hours.textContent = "00";
      if (el.minutes) el.minutes.textContent = "00";
      if (el.seconds) el.seconds.textContent = "00";

      root.classList.add("is-done");
      if (noteEl) noteEl.textContent = "Hari bahagia telah tiba 🎉";

      isDone = true;
      stop();
      return;
    }

    var days = Math.floor(diff / 86400000);
    diff -= days * 86400000;

    var hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;

    var minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;

    var seconds = Math.floor(diff / 1000);

    if (el.days) el.days.textContent = pad(days);
    if (el.hours) el.hours.textContent = pad(hours);
    if (el.minutes) el.minutes.textContent = pad(minutes);
    if (el.seconds) el.seconds.textContent = pad(seconds);
  }

  function start() {
    if (timer || isDone) return;
    render();
    // render() bisa saja menandai isDone (tanggal salah / sudah lewat)
    if (!isDone) {
      timer = setInterval(render, 1000);
    }
  }

  // Mulai hanya saat undangan dibuka — #countdown awalnya di dalam
  // <main id="invitation" hidden>, jadi timer tidak perlu jalan sebelum itu.
  document.addEventListener("invitation:open", start);

  // Hentikan saat tab tidak aktif (hemat baterai),
  // lanjutkan saat kembali — tapi jangan pernah restart bila sudah selesai.
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else if (!timer && !isDone) {
      start();
    }
  });
})();
