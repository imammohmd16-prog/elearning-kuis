/* StatLab - gerbang login (sisi klien, localStorage).
   Dimuat di <head> semua halaman agar pengunjung yang belum login langsung dialihkan. */
(function () {
  var KEY = "statlab.sesi";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var isLogin = page === "login.html";

  function getSesi() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  var sesi = getSesi();

  if (!sesi && !isLogin) { location.replace("login.html"); return; }
  if (sesi && isLogin) { location.replace("index.html"); return; }

  document.addEventListener("DOMContentLoaded", function () {
    if (!isLogin) {
      var out = document.getElementById("logoutBtn");
      if (out) out.addEventListener("click", function () {
        if (confirm("Yakin ingin keluar dari StatLab?")) {
          try { localStorage.removeItem(KEY); } catch (e) {}
          location.replace("login.html");
        }
      });
      return;
    }

    var form = document.getElementById("loginForm");
    var pesan = document.getElementById("loginPesan");
    var email = document.getElementById("loginEmail");
    var pass = document.getElementById("loginPassword");
    var lihat = document.getElementById("lihatPassword");

    function tampil(teks, galat) {
      pesan.textContent = teks;
      pesan.style.color = galat ? "var(--coral-deep)" : "var(--mint-deep)";
    }

    lihat.addEventListener("click", function () {
      var tampilkan = pass.type === "password";
      pass.type = tampilkan ? "text" : "password";
      lihat.textContent = tampilkan ? "Sembunyi" : "Lihat";
      lihat.setAttribute("aria-pressed", String(tampilkan));
      lihat.setAttribute("aria-label", tampilkan ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var em = email.value.trim(), pw = pass.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { tampil("Format email belum benar.", true); email.focus(); return; }
      if (pw.length < 6) { tampil("Kata sandi minimal 6 karakter.", true); pass.focus(); return; }

      // nama panggilan dari email (huruf saja, min. 3 huruf agar lolos validasi kuis)
      var nama = em.split("@")[0].replace(/[^A-Za-z]/g, "");
      nama = nama.length >= 3 ? nama.charAt(0).toUpperCase() + nama.slice(1, 20).toLowerCase() : "Pelajar";
      try {
        localStorage.setItem(KEY, JSON.stringify({ email: em, nama: nama, waktu: Date.now() }));
        var lama = JSON.parse(localStorage.getItem("statlab.nama") || '""');
        if (!lama) localStorage.setItem("statlab.nama", JSON.stringify(nama));
      } catch (err) { tampil("Penyimpanan browser tidak tersedia.", true); return; }

      tampil("Berhasil masuk! Mengalihkan...", false);
      setTimeout(function () { location.replace("index.html"); }, 500);
    });
  });
})();
