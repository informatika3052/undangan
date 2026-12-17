/* ==========================================================================
   File: js/rsvp.js
   Pengiriman konfirmasi kehadiran
   ========================================================================== */
(function () {
  "use strict";

  var form = document.getElementById("rsvp-form");
  var list = document.getElementById("rsvp-list");
  var counter = document.getElementById("rsvp-count");

  if (!form || !list) return;

  var STORAGE_KEY = "undangan.rsvp.v1";

  /* ----------------------------------------------------------------------
     Data contoh (ucapan bawaan)
     ---------------------------------------------------------------------- */
  var SEED = [
    {
      name: "Dimas & Keluarga",
      status: "Hadir",
      message:
        "Barakallahu lakuma wa baraka alaikuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
      time: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      name: "Sinta Maharani",
      status: "Hadir",
      message:
        "Selamat menempuh hidup baru, Raka dan Anindya! Bahagia selalu ya.",
      time: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    },
    {
      name: "Bapak Hendra",
      status: "Masih Ragu",
      message:
        "Semoga acaranya lancar dan penuh berkah. Insya Allah kami usahakan hadir.",
      time: new Date(Date.now() - 1000 * 60 * 60 * 52).toISOString(),
    },
  ];

  /* ----------------------------------------------------------------------
     Penyimpanan lokal
     ---------------------------------------------------------------------- */
  function loadMessages() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (err) {
      return [];
    }
  }

  function saveMessages(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Storage penuh / diblokir — abaikan
    }
  }

  var messages = loadMessages();

  /* ----------------------------------------------------------------------
     Format waktu relatif
     ---------------------------------------------------------------------- */
  function formatTime(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return "";

    var diff = Date.now() - date.getTime();

    if (diff < 0) diff = 0;

    var minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Baru saja";
    if (minutes < 60) return minutes + " menit lalu";

    var hours = Math.floor(minutes / 60);
    if (hours < 24) return hours + " jam lalu";

    var days = Math.floor(hours / 24);
    if (days < 7) return days + " hari lalu";

    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  /* ----------------------------------------------------------------------
     Membuat elemen pesan (aman dari XSS — pakai textContent)
     ---------------------------------------------------------------------- */
  function createItem(entry) {
    var li = document.createElement("li");
    li.className = "message";

    var head = document.createElement("div");
    head.className = "message__head";

    var name = document.createElement("strong");
    name.className = "message__name";
    name.textContent = entry.name || "Tamu";

    var badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = entry.status || "Hadir";

    head.appendChild(name);
    head.appendChild(badge);

    var text = document.createElement("p");
    text.className = "message__text";
    text.textContent = entry.message || "";

    var time = document.createElement("time");
    time.className = "message__time";
    time.dateTime = entry.time || "";
    time.textContent = formatTime(entry.time);

    li.appendChild(head);
    li.appendChild(text);
    li.appendChild(time);

    return li;
  }

  /* ----------------------------------------------------------------------
     Render daftar
     ---------------------------------------------------------------------- */
  function render() {
    list.innerHTML = "";

    var userMessages = messages.slice().reverse(); // terbaru dulu
    var all = userMessages.concat(SEED);

    if (counter) counter.textContent = String(all.length);

    if (!all.length) {
      var empty = document.createElement("li");
      empty.className = "message";
      empty.textContent = "Belum ada ucapan. Jadilah yang pertama.";
      list.appendChild(empty);
      return;
    }

    var fragment = document.createDocumentFragment();
    all.forEach(function (entry) {
      fragment.appendChild(createItem(entry));
    });

    list.appendChild(fragment);
  }

  /* ----------------------------------------------------------------------
     Validasi
     ---------------------------------------------------------------------- */
  function setInvalid(el, invalid) {
    if (!el) return;
    el.classList.toggle("is-invalid", Boolean(invalid));
  }

  function validate(nameEl, statusEl, messageEl) {
    var ok = true;

    var nameVal = nameEl.value.trim();
    var statusVal = statusEl.value;
    var messageVal = messageEl.value.trim();

    setInvalid(nameEl, nameVal.length < 2);
    if (nameVal.length < 2) ok = false;

    setInvalid(statusEl, !statusVal);
    if (!statusVal) ok = false;

    setInvalid(messageEl, messageVal.length < 2);
    if (messageVal.length < 2) ok = false;

    return ok;
  }

  /* ----------------------------------------------------------------------
     Submit
     ---------------------------------------------------------------------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameEl = document.getElementById("rsvp-name");
    var statusEl = document.getElementById("rsvp-status");
    var messageEl = document.getElementById("rsvp-message");

    if (!nameEl || !statusEl || !messageEl) return;

    if (!validate(nameEl, statusEl, messageEl)) {
      if (typeof window.showToast === "function") {
        window.showToast("Mohon lengkapi data terlebih dahulu");
      }
      return;
    }

    var entry = {
      name: nameEl.value.trim().slice(0, 60),
      status: statusEl.value,
      message: messageEl.value.trim().slice(0, 300),
      time: new Date().toISOString(),
    };

    messages.push(entry);
    saveMessages(messages);
    render();

    form.reset();

    [nameEl, statusEl, messageEl].forEach(function (el) {
      el.classList.remove("is-invalid");
    });

    if (typeof window.showToast === "function") {
      window.showToast("Ucapan berhasil dikirim ✓");
    }

    // Gulir halus ke daftar ucapan
    var wrap = list.closest(".rsvp__list-wrap");
    if (wrap && wrap.scrollIntoView) {
      wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ----------------------------------------------------------------------
     Hapus tanda invalid saat pengguna mengetik
     ---------------------------------------------------------------------- */
  form.querySelectorAll("input, select, textarea").forEach(function (el) {
    el.addEventListener("input", function () {
      el.classList.remove("is-invalid");
    });
  });

  /* ----------------------------------------------------------------------
     Render awal
     ---------------------------------------------------------------------- */
  render();
})();
