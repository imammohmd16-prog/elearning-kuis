/* StatLab - logika aplikasi (Vanilla JS)
   Bagian: utilitas, ikon, maskot Loncy, suara, XP & streak, alarm belajar,
   lalu inisialisasi tiap halaman (beranda, materi, kalkulator, kuis, riwayat). */
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Pembuat elemen: h("div", {class:"x"}, "teks", child) */
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k === "innerHTML") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter(x => x != null && x !== false));
  return e;
}

/* ---------- localStorage (aman jika diblokir) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("statlab." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("statlab." + k, JSON.stringify(v)); } catch { /* abaikan */ } }
};

const pad2 = n => String(n).padStart(2, "0");
const tglStr = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const hariIni = () => tglStr(new Date());
const kemarin = () => tglStr(new Date(Date.now() - 864e5));
const acak = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const materiById = id => MATERI.find(m => m.id === Number(id));
const warnaKategori = nama => (KATEGORI.find(k => k.nama === nama) || {}).warna || "#7B4DFF";

/* ---------- Ikon SVG ---------- */
const IKON = {
  home: '<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2"/>',
  flame: '<path fill="currentColor" stroke="none" d="M12 2c.9 3.6 5.2 5.6 5.2 10.2A5.2 5.2 0 0 1 12 17.4a5.2 5.2 0 0 1-5.2-5.2c0-2.1 1-3.4 2.2-4.5.2 1.6.9 2.3 1.9 2.4C10.600 7 10.700 4.300 12 2z"/>',
  bolt: '<path fill="currentColor" stroke="none" d="M13 2 4.500 13.500H11L10 22l8.500-11.500H12z"/>',
  star: '<path fill="currentColor" stroke="none" d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/>',
  moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 0 0 4 0"/>',
  check: '<path d="M5 12.500 9.500 17 19 7.500"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
function svgIkon(nama) {
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IKON[nama] || ""}</svg>`;
}
function pasangIkon(root = document) {
  $$("[data-icon]", root).forEach(e => { e.innerHTML = svgIkon(e.dataset.icon); });
}

/* ---------- Maskot: Loncy si kurva lonceng ---------- */
function maskot(mood = "happy", ukuran = 140) {
  const tinta = "#2B1A6B";
  const mataBulat = (x) => `<circle cx="${x}" cy="86" r="11" fill="#fff" stroke="${tinta}" stroke-width="3.500"/><circle cx="${x + 1.500}" cy="87.500" r="6" fill="${tinta}"/><circle cx="${x + 3.500}" cy="84.500" r="2.200" fill="#fff"/>`;
  const mataTutup = (x, naik) => naik
    ? `<path d="M${x - 9} 90q9 -14 18 0" fill="none" stroke="${tinta}" stroke-width="4.500" stroke-linecap="round"/>`
    : `<path d="M${x - 9} 86q9 9 18 0" fill="none" stroke="${tinta}" stroke-width="4.500" stroke-linecap="round"/>`;
  let mata, mulut, tambah = "", lengan;
  const lenganBawah = `<ellipse cx="50" cy="128" rx="10" ry="16" transform="rotate(28 50 128)" fill="#FFC531" stroke="${tinta}" stroke-width="4"/><ellipse cx="150" cy="128" rx="10" ry="16" transform="rotate(-28 150 128)" fill="#FFC531" stroke="${tinta}" stroke-width="4"/>`;
  const lenganAtas = `<ellipse cx="44" cy="96" rx="10" ry="16" transform="rotate(-38 44 96)" fill="#FFC531" stroke="${tinta}" stroke-width="4"/><ellipse cx="156" cy="96" rx="10" ry="16" transform="rotate(38 156 96)" fill="#FFC531" stroke="${tinta}" stroke-width="4"/>`;
  lengan = lenganBawah;
  if (mood === "cheer") {
    mata = mataTutup(82, true) + mataTutup(118, true);
    mulut = `<path d="M87 101q13 26 26 0z" fill="#7A1F3D" stroke="${tinta}" stroke-width="4" stroke-linejoin="round"/><path d="M93 111q7 7 14 0" fill="#FF8FA3"/>`;
    lengan = lenganAtas;
    tambah = `<path fill="#fff" stroke="${tinta}" stroke-width="2.500" d="m28 40 3 7 7 3-7 3-3 7-3-7-7-3 7-3zM172 30l2.500 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z"/>`;
  } else if (mood === "sad") {
    mata = mataBulat(82) + mataBulat(118) +
      `<path d="M70 77l22-7M130 77l-22-7" stroke="${tinta}" stroke-width="4.500" stroke-linecap="round"/><path d="M76 100q4 8 0 12q-4 -4 0 -12z" fill="#7FD1FF" stroke="${tinta}" stroke-width="2"/>`;
    mulut = `<path d="M90 116q10 -12 20 0" fill="none" stroke="${tinta}" stroke-width="4.500" stroke-linecap="round"/>`;
  } else if (mood === "sleepy") {
    mata = mataTutup(82, false) + mataTutup(118, false);
    mulut = `<ellipse cx="100" cy="110" rx="5" ry="6" fill="#7A1F3D" stroke="${tinta}" stroke-width="3"/>`;
    tambah = `<text x="146" y="46" font-family="Baloo 2,sans-serif" font-weight="800" font-size="26" fill="#fff" stroke="${tinta}" stroke-width="1.500">z</text><text x="162" y="26" font-family="Baloo 2,sans-serif" font-weight="800" font-size="19" fill="#fff" stroke="${tinta}" stroke-width="1.200">z</text>`;
  } else {
    mata = mataBulat(82) + mataBulat(118);
    mulut = `<path d="M89 104q11 13 22 0" fill="none" stroke="${tinta}" stroke-width="4.500" stroke-linecap="round"/>`;
  }
  return `<svg class="maskot-svg" viewBox="0 0 200 200" width="${ukuran}" height="${ukuran}" role="img" aria-label="Loncy, maskot StatLab berbentuk kurva lonceng">
  <ellipse cx="100" cy="188" rx="72" ry="8" fill="rgba(34,23,74,.18)"/>
  ${lengan}
  <path d="M10 180C58 180 52 128 62 92 70 58 82 28 100 28s30 30 38 64c10 36 4 88 52 88z" fill="#FFC531" stroke="${tinta}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M74 52C78 40 86 34 94 34" fill="none" stroke="#FFE59A" stroke-width="6" stroke-linecap="round"/>
  <path d="M100 28Q100 14 110 10" fill="none" stroke="${tinta}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="112" cy="9" r="7" fill="#FF5A6E" stroke="${tinta}" stroke-width="4"/>
  <ellipse cx="100" cy="150" rx="34" ry="24" fill="#FFE59A"/>
  <text x="100" y="161" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="34" fill="${tinta}">σ</text>
  ${mata}
  <ellipse cx="66" cy="104" rx="8" ry="5" fill="#FF7A90" opacity=".6"/><ellipse cx="134" cy="104" rx="8" ry="5" fill="#FF7A90" opacity=".6"/>
  ${mulut}
  ${tambah}
</svg>`;
}
function pasangMaskot(root = document) {
  $$(".mascot", root).forEach(e => { e.innerHTML = maskot(e.dataset.mood || "happy", Number(e.dataset.size) || 140); });
}

/* ---------- Suara (Web Audio) ---------- */
let audioCtx = null;
const suaraAktif = () => store.get("suara", true);
function ctxAudio() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch { return null; }
}
function nada(freq, mulai, dur, jenis = "sine", vol = 0.18) {
  const c = ctxAudio(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + mulai;
  o.type = jenis; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
const SUARA = {
  benar() { nada(659, 0, .14, "triangle"); nada(880, .12, .22, "triangle"); },
  salah() { nada(220, 0, .22, "sawtooth", .12); nada(165, .18, .3, "sawtooth", .12); },
  tik() { nada(1000, 0, .05, "square", .05); },
  mulai() { nada(523, 0, .12, "triangle"); nada(659, .12, .12, "triangle"); nada(784, .24, .25, "triangle"); },
  menang() { [523, 659, 784, 1047].forEach((f, i) => nada(f, i * .13, .25, "triangle")); nada(1047, .6, .5, "triangle"); },
  alarm(ulang = 4) { for (let r = 0; r < ulang; r++) [880, 1109, 1319, 1109].forEach((f, i) => nada(f, r * 1.1 + i * .22, .2, "square", .1)); }
};
function putar(nama, ...arg) { if (suaraAktif() && SUARA[nama]) SUARA[nama](...arg); }

/* ---------- XP, level, streak ---------- */
const TARGET_HARIAN = 50, XP_PER_LEVEL = 150;
const GELAR = ["Pemula Data", "Penjelajah Data", "Analis Muda", "Analis Handal", "Master Statistik", "Legenda Sigma"];
function progres() {
  const xp = store.get("xp", 0), harian = store.get("harian", { tgl: "", xp: 0 }), s = store.get("streak", { n: 0, tgl: "", maks: 0 });
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  return {
    xp, level, gelar: GELAR[Math.min(level - 1, GELAR.length - 1)],
    xpLevel: xp % XP_PER_LEVEL,
    hariXp: harian.tgl === hariIni() ? harian.xp : 0,
    streak: (s.tgl === hariIni() || s.tgl === kemarin()) ? s.n : 0,
    streakMaks: s.maks || 0,
    belajarHariIni: s.tgl === hariIni()
  };
}
function tambahXP(n) {
  if (n <= 0) return;
  store.set("xp", store.get("xp", 0) + n);
  const hr = store.get("harian", { tgl: "", xp: 0 });
  store.set("harian", { tgl: hariIni(), xp: (hr.tgl === hariIni() ? hr.xp : 0) + n });
  const s = store.get("streak", { n: 0, tgl: "", maks: 0 });
  if (s.tgl !== hariIni()) {
    s.n = s.tgl === kemarin() ? s.n + 1 : 1;
    s.tgl = hariIni(); s.maks = Math.max(s.maks || 0, s.n);
    store.set("streak", s);
  }
  perbaruiHeader();
}
function perbaruiHeader() {
  const p = progres();
  const a = $("#hdrStreak"), b = $("#hdrXp");
  if (a) a.textContent = p.streak;
  if (b) b.textContent = p.xp;
}

/* ---------- Header, tema, suara, navigasi (semua halaman) ---------- */
function terapkanTema(tema) {
  document.documentElement.dataset.theme = tema;
  const t = $("#themeToggle");
  if (t) { t.innerHTML = svgIkon(tema === "dark" ? "sun" : "moon"); t.setAttribute("aria-label", tema === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"); }
  window.dispatchEvent(new Event("themechange"));
}
function terapkanSuara() {
  const t = $("#soundToggle");
  if (t) { t.innerHTML = svgIkon(suaraAktif() ? "sound" : "mute"); t.setAttribute("aria-pressed", String(suaraAktif())); t.setAttribute("aria-label", suaraAktif() ? "Matikan suara" : "Nyalakan suara"); }
}
function initUmum() {
  pasangIkon(); pasangMaskot();
  terapkanTema(store.get("tema", "light"));
  terapkanSuara();
  $("#themeToggle").addEventListener("click", () => {
    const baru = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    store.set("tema", baru); terapkanTema(baru);
  });
  $("#soundToggle").addEventListener("click", () => {
    store.set("suara", !suaraAktif()); terapkanSuara();
    if (suaraAktif()) putar("benar");
  });
  const aktif = $(`[data-nav="${document.body.dataset.page}"]`);
  if (aktif) { aktif.classList.add("active"); aktif.setAttribute("aria-current", "page"); }
  perbaruiHeader();
}

/* ---------- Alarm belajar ---------- */
let alarmDialog = null, alarmTimer = null;
function buatAlarmDialog() {
  if (alarmDialog) return alarmDialog;
  const maskotWadah = h("div", { class: "mascot alarm-mascot", "data-mood": "cheer", "data-size": "150" });
  const judul = h("h2", { id: "alarmJudul", text: "Waktunya belajar statistika!" });
  const isi = h("p", { id: "alarmIsi" });
  const mulai = h("a", { class: "btn btn-big", href: "kuis.html", text: "Belajar sekarang" });
  const tunda = h("button", { class: "btn btn-outline", type: "button", text: "Ingatkan 10 menit lagi", onclick: () => {
    store.set("alarmSelesai", ""); store.set("snoozeSampai", Date.now() + 10 * 60000); tutupAlarm();
  } });
  const tutup = h("button", { class: "btn btn-quiet", type: "button", text: "Tutup", onclick: tutupAlarm });
  alarmDialog = h("dialog", { class: "alarm-dialog", "aria-labelledby": "alarmJudul" },
    maskotWadah, judul, isi, h("div", { class: "actions center" }, mulai, tunda, tutup));
  alarmDialog.addEventListener("close", () => { clearInterval(alarmTimer); });
  document.body.append(alarmDialog);
  pasangMaskot(alarmDialog);
  return alarmDialog;
}
function tutupAlarm() { if (alarmDialog && alarmDialog.open) alarmDialog.close(); }
function bunyikanAlarm(uji = false) {
  const d = buatAlarmDialog(), p = progres();
  $("#alarmIsi").textContent = p.streak > 0
    ? `Streak ${p.streak} hari sedang menunggumu. Cukup ${TARGET_HARIAN} XP hari ini untuk menjaganya tetap menyala.`
    : "Mulai streak barumu hari ini. Satu kuis singkat sudah cukup!";
  if (!d.open) { try { d.showModal(); } catch { d.setAttribute("open", ""); } }
  putar("alarm"); clearInterval(alarmTimer);
  let kali = 1; alarmTimer = setInterval(() => { if (!d.open || ++kali > 4) return clearInterval(alarmTimer); putar("alarm", 2); }, 9000);
  if ("vibrate" in navigator && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate([200, 100, 200]);
  if (!uji && "Notification" in window && Notification.permission === "granted") {
    try { new Notification("StatLab: waktunya belajar!", { body: "Loncy menunggumu. Yuk kerjakan satu kuis singkat." }); } catch { /* abaikan */ }
  }
}
function cekAlarm() {
  const p = store.get("pengingat", null);
  if (!p || !p.aktif || !/^\d{2}:\d{2}$/.test(p.jam)) return;
  const sekarang = new Date(), [jam, mnt] = p.jam.split(":").map(Number);
  const target = new Date(sekarang); target.setHours(jam, mnt, 0, 0);
  const selisih = sekarang - target, hari = hariIni();
  if (store.get("alarmSelesai", "") === hari) return;
  const tunda = store.get("snoozeSampai", 0);
  const siap = tunda ? sekarang.getTime() >= tunda : (selisih >= 0 && selisih < 60 * 60000);
  if (!siap) return;
  store.set("snoozeSampai", 0); store.set("alarmSelesai", hari);
  if (progres().belajarHariIni) return; // sudah belajar hari ini, tidak perlu mengingatkan
  bunyikanAlarm();
}

/* ---------- Fungsi statistika ---------- */
const Stat = {
  jumlah: a => a.reduce((s, v) => s + v, 0),
  mean(a) { return this.jumlah(a) / a.length; },
  urut: a => [...a].sort((x, y) => x - y),
  kuantil(a, q) {
    const s = this.urut(a), pos = (s.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
    return s[lo] + (s[hi] - s[lo]) * (pos - lo);
  },
  modus(a) {
    const f = new Map(); a.forEach(v => f.set(v, (f.get(v) || 0) + 1));
    const max = Math.max(...f.values());
    if (max === 1) return [];
    return [...f].filter(([, c]) => c === max).map(([v]) => v).sort((x, y) => x - y);
  },
  variansi(a) { const m = this.mean(a); return a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1); },
  regresi(y) {
    const n = y.length, xs = y.map((_, i) => i + 1), mx = this.mean(xs), my = this.mean(y);
    const sxy = xs.reduce((s, x, i) => s + (x - mx) * (y[i] - my), 0);
    const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
    const syy = y.reduce((s, v) => s + (v - my) ** 2, 0);
    const b = sxy / sxx, a = my - b * mx;
    return { a, b, r2: syy === 0 ? 0 : (sxy * sxy) / (sxx * syy), n };
  },
  rataBergerak(y, k = 3) { return y.map((_, i) => i < k - 1 ? null : this.mean(y.slice(i - k + 1, i + 1))); }
};
const fmt = v => v.toLocaleString("id-ID", { maximumFractionDigits: 3 });

/* ================= BERANDA ================= */
function initBeranda() {
  const p = progres(), nama = store.get("nama", "");
  $("#sapa").textContent = nama || "calon statistisi";

  // kartu progres
  $("#kartuStreak").textContent = p.streak;
  $("#kartuStreakInfo").textContent = p.streak > 0 ? (p.belajarHariIni ? "hari beruntun, hari ini aman!" : "hari beruntun, belajar hari ini agar tidak putus") : "belum ada streak, mulai hari ini";
  $("#kartuXp").textContent = p.xp;
  $("#kartuLevel").textContent = `Level ${p.level} · ${p.gelar}`;
  $("#barLevel").style.width = (p.xpLevel / XP_PER_LEVEL * 100) + "%";
  $("#kartuMateri").textContent = `${store.get("selesai", []).length}/${MATERI.length}`;
  const ringFg = $("#ringFg"), kel = 2 * Math.PI * 52, rasio = Math.min(1, p.hariXp / TARGET_HARIAN);
  ringFg.style.strokeDasharray = kel;
  requestAnimationFrame(() => { ringFg.style.strokeDashoffset = kel * (1 - rasio); });
  $("#ringTeks").textContent = `${Math.min(p.hariXp, TARGET_HARIAN)}/${TARGET_HARIAN}`;

  // gelembung ucapan maskot
  const bubble = $("#bubble"), jam = new Date().getHours();
  let ucap;
  if (p.hariXp >= TARGET_HARIAN) ucap = "Target hari ini tercapai! Kamu hebat!";
  else if (p.hariXp > 0) ucap = `Sedikit lagi! Kurang ${TARGET_HARIAN - p.hariXp} XP untuk target hari ini.`;
  else if (jam < 11) ucap = "Selamat pagi! Mulai hari dengan satu kuis kecil?";
  else if (jam < 18) ucap = "Halo! Yuk belajar sebentar, cukup 5 menit.";
  else ucap = "Malam begini enaknya latihan soal. Ayo!";
  bubble.textContent = ucap;

  // form alarm
  const form = $("#alarmForm"), aktif = $("#alarmAktif"), jamIn = $("#alarmJam"), err = $("#alarmError"), info = $("#alarmInfo");
  const simpanan = store.get("pengingat", { aktif: false, jam: "19:00" });
  aktif.checked = simpanan.aktif; jamIn.value = simpanan.jam;
  const tampilInfo = () => {
    const x = store.get("pengingat", null);
    info.textContent = x && x.aktif ? `Alarm aktif setiap hari pukul ${x.jam}. Alarm berbunyi selama halaman StatLab terbuka di browser.` : "Alarm belum aktif.";
  };
  tampilInfo();
  $$("[data-jam]").forEach(b => b.addEventListener("click", () => { jamIn.value = b.dataset.jam; err.textContent = ""; }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!jamIn.value) { err.textContent = "Pilih jam pengingat terlebih dahulu."; jamIn.focus(); return; }
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(jamIn.value)) { err.textContent = "Format jam tidak valid. Gunakan format JJ:MM, misalnya 19:00."; return; }
    err.textContent = "";
    store.set("pengingat", { aktif: aktif.checked, jam: jamIn.value });
    store.set("alarmSelesai", ""); store.set("snoozeSampai", 0);
    if (aktif.checked && "Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
    ctxAudio(); putar("benar");
    tampilInfo();
    info.textContent += " Tersimpan!";
  });
  $("#alarmTes").addEventListener("click", () => { ctxAudio(); bunyikanAlarm(true); });
}

/* ================= MATERI ================= */
function initMateri() {
  const wadah = $("#daftarMateri"), info = $("#infoMateri"), cari = $("#cari"), chipWadah = $("#filterKategori");
  const dlg = $("#dialogMateri");
  let kategori = "Semua", selesai = store.get("selesai", []), terbuka = null;

  ["Semua", ...KATEGORI.map(k => k.nama)].forEach((nama, i) => {
    const c = h("button", { class: "chip" + (i === 0 ? " active" : ""), type: "button", "data-kategori": nama, text: nama, "aria-pressed": String(i === 0) });
    if (i > 0) c.style.setProperty("--kat", warnaKategori(nama));
    chipWadah.append(c);
  });

  function perbaruiProgres() {
    $("#progresTeks").textContent = `${selesai.length} dari ${MATERI.length} materi selesai`;
    $("#barMateri").style.width = (selesai.length / MATERI.length * 100) + "%";
    $("#progresBar").setAttribute("aria-valuenow", String(selesai.length));
    $("#progresBar").setAttribute("aria-valuemax", String(MATERI.length));
  }

  function togglSelesai(m) {
    const sudah = selesai.includes(m.id);
    selesai = sudah ? selesai.filter(x => x !== m.id) : [...selesai, m.id];
    store.set("selesai", selesai);
    const hadiah = store.get("xpMateri", []);
    if (!sudah && !hadiah.includes(m.id)) { hadiah.push(m.id); store.set("xpMateri", hadiah); tambahXP(20); putar("benar"); }
    perbaruiProgres();
  }

  function buatKartu(m) {
    const done = selesai.includes(m.id);
    const kartu = h("article", { class: "card materi-card" + (done ? " done" : ""), style: `--kat:${warnaKategori(m.kategori)}` },
      h("div", { class: "card-top" }, h("span", { class: "nomor", text: m.id }), h("span", { class: "tag", text: m.kategori }),
        done ? h("span", { class: "centang", title: "Selesai", innerHTML: svgIkon("check") }) : null),
      h("h3", { text: m.judul }), h("p", { class: "muted", text: m.ringkas }),
      h("div", { class: "card-actions" },
        h("button", { class: "btn", type: "button", text: "Baca materi", onclick: () => bukaDialog(m) }),
        h("a", { class: "btn btn-outline", href: `kuis.html?topik=m:${m.id}`, text: "Latihan" })));
    const c = kartu.querySelector(".centang"); if (c) c.innerHTML = svgIkon("check");
    return kartu;
  }

  function tampilkan() {
    const kata = cari.value.trim().toLowerCase();
    const hasil = MATERI.filter(m => (kategori === "Semua" || m.kategori === kategori) &&
      (m.judul + " " + m.ringkas + " " + m.isi.join(" ")).toLowerCase().includes(kata));
    wadah.replaceChildren(...hasil.map(buatKartu));
    info.textContent = hasil.length ? `${hasil.length} materi ditemukan.` : "Tidak ada materi yang cocok. Coba kata kunci lain atau pilih kategori Semua.";
  }

  function bukaDialog(m) {
    terbuka = m;
    const idx = MATERI.indexOf(m);
    const isiDlg = $("#isiDialog");
    isiDlg.style.setProperty("--kat", warnaKategori(m.kategori));
    isiDlg.replaceChildren(
      h("p", { class: "tag", text: `${m.kategori} · Materi ${m.id} dari ${MATERI.length}` }),
      h("h2", { id: "judulDialog", text: m.judul }),
      ...m.isi.map(t => h("p", { text: t })),
      h("h3", { text: "Rumus penting" }),
      h("div", { class: "rumus-box" }, ...m.rumus.map(r => h("code", { class: "formula", text: r }))),
      h("h3", { text: "Contoh hitung" }),
      h("div", { class: "contoh-box" }, h("p", { class: "contoh-soal", text: m.contoh.soal }),
        h("ol", {}, ...m.contoh.langkah.map(l => h("li", { text: l })))),
      h("p", { class: "tips" }, h("strong", { text: "Tips Loncy: " }), m.tips));
    const aksi = $("#aksiDialog");
    const tandai = h("button", { class: "btn", type: "button" });
    const label = () => { tandai.textContent = selesai.includes(m.id) ? "Batal selesai" : "Tandai selesai (+20 XP)"; };
    label();
    tandai.addEventListener("click", () => { togglSelesai(m); label(); tampilkan(); });
    aksi.replaceChildren(
      h("button", { class: "btn btn-quiet", type: "button", disabled: idx === 0, text: "← Sebelumnya", onclick: () => bukaDialog(MATERI[idx - 1]) }),
      tandai,
      h("a", { class: "btn btn-outline", href: `kuis.html?topik=m:${m.id}`, text: "Latihan topik ini" }),
      h("button", { class: "btn btn-quiet", type: "button", disabled: idx === MATERI.length - 1, text: "Berikutnya →", onclick: () => bukaDialog(MATERI[idx + 1]) }));
    $("#scrollDialog").scrollTop = 0;
    if (!dlg.open) { try { dlg.showModal(); } catch { dlg.setAttribute("open", ""); } }
    history.replaceState(null, "", "#m-" + m.id);
  }

  $("#tutupDialog").addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => { history.replaceState(null, "", location.pathname + location.search); });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  cari.addEventListener("input", tampilkan);
  chipWadah.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    $$(".chip", chipWadah).forEach(x => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
    c.classList.add("active"); c.setAttribute("aria-pressed", "true");
    kategori = c.dataset.kategori; tampilkan();
  });
  perbaruiProgres(); tampilkan();
  const hash = location.hash.match(/^#m-(\d+)$/);
  if (hash && materiById(hash[1])) bukaDialog(materiById(hash[1]));
}

/* ================= KALKULATOR ================= */
function parseData(teks) {
  const bagian = teks.split(/[\s,;]+/).filter(Boolean);
  if (!bagian.length) return { error: "Data tidak boleh kosong. Masukkan minimal 2 angka." };
  const angka = [];
  for (const b of bagian) {
    const n = Number(b.replace(",", "."));
    if (!Number.isFinite(n)) return { error: `"${b}" bukan angka. Gunakan angka, dipisah spasi, koma, atau titik koma.` };
    angka.push(n);
  }
  if (angka.length < 2) return { error: "Masukkan minimal 2 angka agar statistik dan tren bisa dihitung." };
  return { angka };
}

function gambarGrafik(canvas, y, reg, ma) {
  const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, hh = 300;
  canvas.width = w * dpr; canvas.height = hh * dpr; canvas.style.height = hh + "px";
  const c = canvas.getContext("2d");
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const css = getComputedStyle(document.documentElement);
  const warna = n => css.getPropertyValue(n).trim();
  const pad = { l: 50, r: 16, t: 14, b: 30 };
  const trenAwal = reg.a + reg.b, trenAkhir = reg.a + reg.b * y.length;
  let min = Math.min(...y, trenAwal, trenAkhir), max = Math.max(...y, trenAwal, trenAkhir);
  if (min === max) { min -= 1; max += 1; }
  const gx = i => pad.l + i * (w - pad.l - pad.r) / (y.length - 1);
  const gy = v => pad.t + (max - v) * (hh - pad.t - pad.b) / (max - min);

  c.font = "13px Nunito, sans-serif";
  c.fillStyle = warna("--muted"); c.strokeStyle = warna("--line"); c.lineWidth = 1;
  c.textAlign = "right"; c.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const v = min + (max - min) * i / 4, py = gy(v);
    c.beginPath(); c.moveTo(pad.l, py); c.lineTo(w - pad.r, py); c.stroke();
    c.fillText(v.toLocaleString("id-ID", { maximumFractionDigits: 1 }), pad.l - 8, py);
  }
  c.textAlign = "center"; c.textBaseline = "top";
  const langkah = Math.ceil(y.length / 10);
  for (let i = 0; i < y.length; i += langkah) c.fillText(i + 1, gx(i), hh - pad.b + 8);

  const garis = (titik, warnaGaris, tebal, putus) => {
    c.beginPath(); c.setLineDash(putus || []); c.strokeStyle = warnaGaris; c.lineWidth = tebal; c.lineJoin = "round"; c.lineCap = "round";
    let mulai = true;
    titik.forEach(([x, py]) => { if (py === null) return; mulai ? c.moveTo(x, py) : c.lineTo(x, py); mulai = false; });
    c.stroke(); c.setLineDash([]);
  };
  garis(ma.map((v, i) => [gx(i), v === null ? null : gy(v)]), warna("--mint"), 3.5);
  garis([[gx(0), gy(trenAwal)], [gx(y.length - 1), gy(trenAkhir)]], warna("--sun-deep"), 3.5, [8, 6]);
  garis(y.map((v, i) => [gx(i), gy(v)]), warna("--primary"), 3.5);
  y.forEach((v, i) => {
    c.beginPath(); c.arc(gx(i), gy(v), 5, 0, Math.PI * 2);
    c.fillStyle = warna("--surface"); c.fill(); c.strokeStyle = warna("--primary"); c.lineWidth = 3; c.stroke();
  });
}

function tafsirTren(reg) {
  const b = fmt(Math.abs(reg.b)), r2 = fmt(reg.r2);
  if (reg.r2 < 0.1) return `Tidak ada tren linear yang jelas (R² = ${r2}). Data lebih banyak bergerak acak atau mengikuti pola lain.`;
  const kuat = reg.r2 >= 0.7 ? "cukup kuat" : "lemah sampai sedang";
  return reg.b > 0
    ? `Tren naik ${kuat}: rata-rata bertambah sekitar ${b} per periode (R² = ${r2}).`
    : `Tren turun ${kuat}: rata-rata berkurang sekitar ${b} per periode (R² = ${r2}).`;
}

function initKalkulator() {
  const input = $("#dataInput"), err = $("#dataError"), hasil = $("#hasilKalk");
  let terakhir = null;
  const render = () => { if (terakhir) gambarGrafik($("#grafik"), terakhir.y, terakhir.reg, terakhir.ma); };

  $("#dataForm").addEventListener("submit", e => {
    e.preventDefault();
    const p = parseData(input.value);
    if (p.error) { err.textContent = p.error; hasil.hidden = true; terakhir = null; input.setAttribute("aria-invalid", "true"); return; }
    err.textContent = ""; input.removeAttribute("aria-invalid");
    const y = p.angka, urut = Stat.urut(y), modus = Stat.modus(y);
    const q1 = Stat.kuantil(y, .25), q3 = Stat.kuantil(y, .75), sd = Math.sqrt(Stat.variansi(y)), iqr = q3 - q1;
    const pencilan = y.filter(v => v < q1 - 1.5 * iqr || v > q3 + 1.5 * iqr);
    const baris = [
      ["Banyak data (n)", y.length], ["Jumlah", fmt(Stat.jumlah(y))], ["Mean", fmt(Stat.mean(y))],
      ["Median", fmt(Stat.kuantil(y, .5))], ["Modus", modus.length ? modus.map(fmt).join(", ") : "Tidak ada"],
      ["Minimum", fmt(urut[0])], ["Maksimum", fmt(urut[urut.length - 1])], ["Rentang", fmt(urut[urut.length - 1] - urut[0])],
      ["Q1", fmt(q1)], ["Q3", fmt(q3)], ["IQR", fmt(iqr)],
      ["Variansi sampel", fmt(Stat.variansi(y))], ["Simpangan baku", fmt(sd)],
      ["Koef. variasi", Stat.mean(y) !== 0 ? fmt(sd / Math.abs(Stat.mean(y)) * 100) + "%" : "-"],
      ["Pencilan", pencilan.length ? pencilan.map(fmt).join(", ") : "Tidak ada"]
    ];
    $("#statGrid").replaceChildren(...baris.map(([l, v]) => h("div", {}, h("span", { class: "lbl", text: l }), h("span", { class: "val", text: v }))));
    const reg = Stat.regresi(y);
    terakhir = { y, reg, ma: Stat.rataBergerak(y, 3) };
    $("#tafsir").textContent = tafsirTren(reg) + ` Persamaan tren: y = ${fmt(reg.a)} + ${fmt(reg.b)}·t.`;
    hasil.hidden = false; render();
  });
  $("#contoh").addEventListener("click", () => {
    input.value = "12, 15, 14, 18, 21, 20, 24, 27, 26, 30, 33, 31";
    err.textContent = ""; $("#dataForm").requestSubmit();
  });
  $("#bersih").addEventListener("click", () => { input.value = ""; err.textContent = ""; hasil.hidden = true; terakhir = null; input.focus(); });
  window.addEventListener("resize", render);
  window.addEventListener("themechange", render);
}

/* ================= KUIS (gaya arena) ================= */
const BOT = [
  { n: "Kak Mean", akurasi: .8, cepat: .45 }, { n: "Dek Median", akurasi: .65, cepat: .55 },
  { n: "Mba Modus", akurasi: .55, cepat: .35 }, { n: "Pak Sigma", akurasi: .9, cepat: .6 }
];
const WAKTU_SOAL = 20;
const BENTUK = [
  '<path d="M12 3 22 21H2z"/>', '<path d="M12 2 22 12 12 22 2 12z"/>', '<circle cx="12" cy="12" r="10"/>', '<rect x="3" y="3" width="18" height="18" rx="2"/>'
];

function initKuis() {
  const tahap = id => ["lobi", "hitung", "main", "umpan", "akhir"].forEach(s => { $("#tahap-" + s).hidden = s !== id; });
  const nama = $("#nama"), namaError = $("#namaError"), topikError = $("#topikError"), topik = $("#topik");
  let game = null, penunda = [];
  const tunggu = (fn, ms) => { const t = setTimeout(fn, ms); penunda.push(t); return t; };
  const bersihkanPenunda = () => { penunda.forEach(clearTimeout); penunda = []; if (game) clearInterval(game.timer); };

  nama.value = store.get("nama", "");
  $("#pin").textContent = `${Math.floor(100 + Math.random() * 900)} ${Math.floor(1000 + Math.random() * 9000)}`;

  /* isi pilihan topik */
  const grup = (label, opsi) => h("optgroup", { label }, ...opsi.map(([v, t]) => h("option", { value: v, text: t })));
  const salahTersimpan = () => store.get("salah", []);
  topik.append(
    grup("Campuran", [["semua", "Semua topik (acak)"]]),
    grup("Per kategori", KATEGORI.map(k => ["kat:" + k.nama, k.nama])),
    grup("Per materi", MATERI.map(m => ["m:" + m.id, `${m.id}. ${m.judul}`])),
    grup("Ulangi", [["salah", "Soal yang pernah salah"]]));
  const prm = new URLSearchParams(location.search);
  if ($(`#topik option[value="${prm.get("topik")}"]`)) topik.value = prm.get("topik");
  const badgeSalah = $("#infoSalah");
  badgeSalah.textContent = salahTersimpan().length ? `${salahTersimpan().length} soal menunggu diulang` : "";

  function kumpulkanSoal(kode) {
    if (kode === "semua") return SOAL;
    if (kode === "salah") return SOAL.filter(s => salahTersimpan().includes(s.id));
    if (kode.startsWith("kat:")) return SOAL.filter(s => materiById(s.m).kategori === kode.slice(4));
    return SOAL.filter(s => s.m === Number(kode.slice(2)));
  }
  const labelTopik = kode => { const o = $(`#topik option[value="${kode}"]`); return o ? o.textContent : kode; };

  /* ---- lobi ---- */
  $("#lobiForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = nama.value.trim();
    namaError.textContent = ""; topikError.textContent = "";
    if (!v) { namaError.textContent = "Nama tidak boleh kosong."; nama.focus(); return; }
    if (v.length < 3) { namaError.textContent = "Nama minimal 3 karakter."; nama.focus(); return; }
    if (!/^[A-Za-z\s.'-]+$/.test(v)) { namaError.textContent = "Nama hanya boleh berisi huruf dan spasi."; nama.focus(); return; }
    const pool = kumpulkanSoal(topik.value);
    if (!pool.length) { topikError.textContent = "Belum ada soal yang pernah salah. Kerjakan kuis dulu, lalu soal yang keliru akan muncul di sini."; return; }
    store.set("nama", v);
    const mode = $("input[name=mode]:checked").value;
    const jumlah = Math.min(Number($("#jumlah").value), pool.length);
    mulaiGame(v, mode, topik.value, acak(pool).slice(0, jumlah));
  });

  function mulaiGame(peserta, mode, kodeTopik, soal) {
    ctxAudio(); bersihkanPenunda();
    game = {
      nama: peserta, mode, kodeTopik, soal, idx: 0, skor: 0, streak: 0, benar: 0, jawaban: [], terjawab: false,
      bots: mode === "seru" ? BOT.map(b => ({ ...b, skor: 0 })) : [], timer: null
    };
    tahap("hitung");
    const angka = $("#angkaHitung"); let n = 3; angka.textContent = n; putar("tik");
    const loop = () => {
      n--;
      if (n > 0) { angka.textContent = n; angka.classList.remove("pop"); void angka.offsetWidth; angka.classList.add("pop"); putar("tik"); tunggu(loop, 800); }
      else { putar("mulai"); tampilSoal(); }
    };
    angka.classList.add("pop"); tunggu(loop, 800);
  }

  /* ---- soal ---- */
  function tampilSoal() {
    const s = game.soal[game.idx];
    game.urut = acak([0, 1, 2, 3]); game.mulai = performance.now(); game.terjawab = false;
    $("#noSoal").textContent = `${game.idx + 1} / ${game.soal.length}`;
    $("#skorLive").textContent = game.skor;
    $("#modeLabel").textContent = game.mode === "seru" ? "Kuis Seru" : "Latihan Santai";
    $("#teksSoal").textContent = s.t;
    $("#progresSoal").style.width = (game.idx / game.soal.length * 100) + "%";
    $("#pilihan").replaceChildren(...game.urut.map((oi, pos) =>
      h("button", { class: `ans ans-${pos}`, type: "button", "data-oi": oi, onclick: () => jawab(oi) },
        h("span", { class: "shape", innerHTML: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">${BENTUK[pos]}</svg>` }),
        h("span", { class: "ans-text", text: s.o[oi] }),
        h("kbd", { class: "ans-key", text: pos + 1, "aria-hidden": "true" }))));
    const waktu = $("#kotakWaktu");
    waktu.hidden = game.mode !== "seru";
    tahap("main");
    $(".ans").focus({ preventScroll: true });
    if (game.mode === "seru") mulaiTimer();
  }

  function mulaiTimer() {
    clearInterval(game.timer);
    const t0 = performance.now(), bar = $("#barWaktu"), angka = $("#detik");
    let terakhirTik = -1;
    const tik = () => {
      const sisa = Math.max(0, WAKTU_SOAL - (performance.now() - t0) / 1000);
      bar.style.width = (sisa / WAKTU_SOAL * 100) + "%";
      angka.textContent = Math.ceil(sisa);
      const mendesak = sisa <= 5;
      bar.classList.toggle("urgent", mendesak); angka.classList.toggle("urgent", mendesak);
      if (mendesak && Math.ceil(sisa) !== terakhirTik && sisa > 0) { terakhirTik = Math.ceil(sisa); putar("tik"); }
      if (sisa <= 0) jawab(-1);
    };
    game.timer = setInterval(tik, 100); tik();
  }

  function jawab(oi) {
    if (!game || game.terjawab || $("#tahap-main").hidden) return;
    game.terjawab = true; clearInterval(game.timer);
    const s = game.soal[game.idx], benar = oi === s.k;
    const dipakai = Math.min((performance.now() - game.mulai) / 1000, WAKTU_SOAL);
    let poin = 0, bonus = 0;
    if (benar) {
      game.streak++; game.benar++;
      if (game.mode === "seru") { poin = Math.round(1000 * (1 - dipakai / WAKTU_SOAL / 2)); bonus = game.streak >= 2 ? Math.min(game.streak - 1, 5) * 100 : 0; }
    } else game.streak = 0;
    game.skor += poin + bonus;
    game.jawaban.push({ id: s.id, oi, benar, poin: poin + bonus, bonus, waktuHabis: oi === -1 });
    game.bots.forEach(b => {
      if (Math.random() < b.akurasi) {
        const frac = Math.min(.95, Math.max(.1, b.cepat + (Math.random() - .5) * .4));
        b.skor += Math.round(1000 * (1 - frac / 2));
      }
    });
    putar(benar ? "benar" : "salah");
    $$(".ans").forEach(b => {
      b.disabled = true;
      const idx = Number(b.dataset.oi);
      if (idx === s.k) b.classList.add("is-benar");
      else if (idx === oi) b.classList.add("is-salah");
      else b.classList.add("is-redup");
    });
    $("#skorLive").textContent = game.skor;
    tunggu(tampilUmpan, 900);
  }

  document.addEventListener("keydown", e => {
    if ($("#tahap-main").hidden || game === null) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4) { const b = $$(".ans")[n - 1]; if (b && !b.disabled) b.click(); }
  });

  /* ---- umpan balik tiap soal ---- */
  function tampilUmpan() {
    const j = game.jawaban[game.idx], s = game.soal[game.idx], terakhir = game.idx === game.soal.length - 1;
    const banner = $("#umpanBanner");
    banner.className = "umpan-banner " + (j.benar ? "benar" : "salah");
    $("#umpanJudul").textContent = j.benar ? "Benar!" : (j.waktuHabis ? "Waktu habis!" : "Belum tepat");
    $("#umpanMaskot").innerHTML = maskot(j.benar ? "cheer" : "sad", 130);
    const info = [];
    if (game.mode === "seru") {
      info.push(j.benar ? `+${j.poin - j.bonus} poin` : "+0 poin");
      if (j.bonus) info.push(`Beruntun ×${game.streak}: +${j.bonus}`);
    } else if (j.benar) info.push("+10 XP");
    $("#umpanPoin").textContent = info.join(" · ");
    $("#umpanJawaban").textContent = j.benar ? "" : `Jawaban yang tepat: ${s.o[s.k]}`;
    $("#umpanPenjelasan").textContent = s.p;
    const lnk = $("#umpanMateri"); const mm = materiById(s.m);
    lnk.textContent = `Pelajari: ${mm.judul}`; lnk.href = `materi.html#m-${mm.id}`;
    const papan = $("#papanMini"); papan.hidden = game.mode !== "seru";
    if (game.mode === "seru") {
      const baris = [{ n: game.nama, skor: game.skor, kamu: true }, ...game.bots.map(b => ({ n: b.n, skor: b.skor }))].sort((a, b) => b.skor - a.skor);
      $("#isiPapan").replaceChildren(...baris.map((r, i) => h("li", { class: r.kamu ? "kamu" : "" },
        h("span", { class: "rank", text: i + 1 }), h("span", { class: "pn", text: r.n }), h("span", { class: "ps", text: r.skor }))));
    }
    const lanjut = $("#lanjut");
    lanjut.textContent = terakhir ? "Lihat hasil" : "Soal berikutnya";
    tahap("umpan"); lanjut.focus({ preventScroll: true });
  }
  $("#lanjut").addEventListener("click", () => {
    if (game.idx < game.soal.length - 1) { game.idx++; tampilSoal(); } else akhirGame();
  });

  /* ---- hasil ---- */
  function akhirGame() {
    bersihkanPenunda();
    const total = game.soal.length, benar = game.benar, skor = Math.round(benar / total * 100);
    const xp = benar * 10 + 20;
    const papan = [{ n: game.nama, skor: game.skor, kamu: true }, ...game.bots.map(b => ({ n: b.n, skor: b.skor }))].sort((a, b) => b.skor - a.skor);
    const peringkat = game.mode === "seru" ? papan.findIndex(r => r.kamu) + 1 : 0;

    // simpan riwayat, XP, dan bank soal salah
    const riwayat = store.get("riwayat", []);
    riwayat.unshift({ waktu: new Date().toISOString(), nama: game.nama, mode: game.mode, topik: labelTopik(game.kodeTopik), benar, total, skor, poin: game.skor, peringkat });
    store.set("riwayat", riwayat.slice(0, 100));
    let bank = salahTersimpan();
    game.jawaban.forEach(j => { bank = j.benar ? bank.filter(x => x !== j.id) : (bank.includes(j.id) ? bank : [...bank, j.id]); });
    store.set("salah", bank);
    tambahXP(xp);

    const menang = game.mode === "seru" ? peringkat <= 3 : skor >= 70;
    $("#akhirMaskot").innerHTML = maskot(menang ? "cheer" : "happy", 150);
    $("#akhirJudul").textContent = menang ? `Mantap, ${game.nama}!` : `Selesai, ${game.nama}!`;
    $("#akhirRingkas").textContent = game.mode === "seru"
      ? `Kamu finis di peringkat ${peringkat} dari ${papan.length} dengan ${game.skor} poin.`
      : `Kamu menjawab benar ${benar} dari ${total} soal.`;

    // podium
    const podium = $("#podium"); podium.hidden = game.mode !== "seru";
    if (game.mode === "seru") {
      const urutan = [papan[1], papan[0], papan[2]], tinggi = [2, 1, 3];
      podium.replaceChildren(...urutan.map((r, i) => h("div", { class: `pod pod-${tinggi[i]}` + (r.kamu ? " kamu" : "") },
        h("span", { class: "pod-nama", text: r.n }), h("span", { class: "pod-skor", text: r.skor }), h("span", { class: "pod-blok", text: tinggi[i] }))));
    }
    $("#akhirStat").replaceChildren(
      statKecil("Benar", `${benar}/${total}`), statKecil("Akurasi", skor + "%"),
      statKecil(game.mode === "seru" ? "Poin" : "XP", game.mode === "seru" ? game.skor : `+${xp}`), statKecil("XP didapat", `+${xp}`));

    const salah = game.jawaban.map((j, i) => ({ j, s: game.soal[i] })).filter(x => !x.j.benar);
    $("#reviewJudul").textContent = salah.length ? `Perlu diulang (${salah.length})` : "Semua soal benar. Luar biasa!";
    $("#reviewList").replaceChildren(...salah.map(({ s }) => h("li", { class: "review-item" },
      h("strong", { text: s.t }), h("span", { class: "benar", text: `Jawaban tepat: ${s.o[s.k]}` }), h("span", { class: "muted", text: s.p }),
      h("a", { href: `materi.html#m-${s.m}`, text: `Baca ulang: ${materiById(s.m).judul}` }))));
    $("#btnUlangSalah").hidden = !bank.length;
    $("#btnUlangSalah").href = "kuis.html?topik=salah";
    tahap("akhir"); menang ? (putar("menang"), konfeti()) : putar("benar");
    window.scrollTo({ top: 0 });
  }
  const statKecil = (l, v) => h("div", {}, h("span", { class: "lbl", text: l }), h("span", { class: "val", text: v }));
  $("#btnUlang").addEventListener("click", () => { bersihkanPenunda(); game = null; tahap("lobi"); badgeSalah.textContent = salahTersimpan().length ? `${salahTersimpan().length} soal menunggu diulang` : ""; });
}

function konfeti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const warna = ["#FFC531", "#FF5A6E", "#3BA7FF", "#1FCB8F", "#fff"], w = h("div", { class: "konfeti", "aria-hidden": "true" });
  for (let i = 0; i < 40; i++) {
    const k = h("i"); k.style.cssText = `left:${Math.random() * 100}%;background:${warna[i % warna.length]};animation-delay:${Math.random() * .6}s;animation-duration:${1.8 + Math.random() * 1.4}s;transform:rotate(${Math.random() * 360}deg)`;
    w.append(k);
  }
  document.body.append(w); setTimeout(() => w.remove(), 3600);
}

/* ================= RIWAYAT ================= */
const LENCANA = [
  { id: "pertama", nama: "Langkah Pertama", desk: "Selesaikan 1 kuis", ikon: "play", ok: c => c.riwayat.length >= 1 },
  { id: "kutu", nama: "Kutu Buku", desk: "Selesaikan 5 materi", ikon: "book", ok: c => c.selesai.length >= 5 },
  { id: "khatam", nama: "Khatam Materi", desk: "Selesaikan semua materi", ikon: "check", ok: c => c.selesai.length >= MATERI.length },
  { id: "api", nama: "Api Semangat", desk: "Streak 3 hari", ikon: "flame", ok: c => c.p.streakMaks >= 3 },
  { id: "sempurna", nama: "Sempurna", desk: "Skor 100 di satu kuis", ikon: "star", ok: c => c.riwayat.some(r => r.skor === 100) },
  { id: "juara", nama: "Juara Arena", desk: "Peringkat 1 di Kuis Seru", ikon: "trophy", ok: c => c.riwayat.some(r => r.peringkat === 1) },
  { id: "xp", nama: "Kolektor XP", desk: "Kumpulkan 500 XP", ikon: "bolt", ok: c => c.p.xp >= 500 },
  { id: "tajam", nama: "Mata Elang", desk: "Skor 90+ di 3 kuis", ikon: "target", ok: c => c.riwayat.filter(r => r.skor >= 90).length >= 3 }
];

function initRiwayat() {
  const body = $("#isiRiwayat"), kosong = $("#kosong"), hapus = $("#hapus"), tabel = $("#tabelWrap");
  function tampil() {
    const data = store.get("riwayat", []), p = progres();
    body.replaceChildren(...data.map(r => {
      const tr = h("tr");
      const waktu = new Date(r.waktu);
      [isNaN(waktu) ? r.waktu : waktu.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }), r.nama, r.mode === "seru" ? "Kuis Seru" : "Latihan", r.topik,
        `${r.benar}/${r.total}`, r.mode === "seru" ? r.poin : "-", r.skor, r.peringkat ? "#" + r.peringkat : "-"].forEach(v => tr.append(h("td", { text: v })));
      return tr;
    }));
    kosong.hidden = data.length > 0; tabel.hidden = data.length === 0; hapus.hidden = data.length === 0;
    $("#rKuis").textContent = data.length;
    $("#rBest").textContent = data.length ? Math.max(...data.map(r => r.skor)) : "-";
    $("#rRata").textContent = data.length ? Math.round(data.reduce((s, r) => s + r.skor, 0) / data.length) : "-";
    $("#rXp").textContent = p.xp;
    $("#rLevel").textContent = `Level ${p.level} · ${p.gelar}`;
    const ctx = { riwayat: data, selesai: store.get("selesai", []), p };
    $("#lencana").replaceChildren(...LENCANA.map(l => {
      const ok = l.ok(ctx);
      return h("li", { class: "lencana" + (ok ? " dapat" : "") },
        h("span", { class: "lencana-ikon", innerHTML: svgIkon(ok ? l.ikon : "lock") }),
        h("strong", { text: l.nama }), h("span", { class: "muted", text: l.desk }));
    }));
    const salah = store.get("salah", []).length;
    $("#infoSalahRiwayat").textContent = salah ? `${salah} soal menunggu diulang.` : "Tidak ada soal yang perlu diulang. Keren!";
  }
  hapus.addEventListener("click", () => { if (confirm("Hapus semua riwayat nilai?")) { store.set("riwayat", []); tampil(); } });
  tampil();
}

/* ================= START ================= */
initUmum();
({ beranda: initBeranda, materi: initMateri, kalkulator: initKalkulator, kuis: initKuis, riwayat: initRiwayat, login: () => {} })[document.body.dataset.page]();
cekAlarm(); setInterval(cekAlarm, 15000);
