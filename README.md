# StatLab - Belajar Statistika Bersama Loncy

Proyek Akhir Mata Kuliah Pemrograman Website (HTML5, CSS3, Vanilla JavaScript, tanpa framework).

## Deskripsi
StatLab adalah website e-learning Statistika bergaya gim. Pengguna membaca **20 materi** (dasar, deskriptif, peluang, distribusi, inferensi, regresi dan tren), menghitung statistik dari data sendiri di **Kalkulator**, lalu bertanding di **Arena Kuis** (60 soal, timer, poin kecepatan, papan skor melawan 4 bot). Ada XP, level, streak harian, lencana, **alarm belajar**, dan maskot **Loncy**, si kurva lonceng (distribusi normal) berbentuk lucu.

## Struktur
```
login.html  index.html  materi.html  kalkulator.html  kuis.html  riwayat.html
css/style.css
js/data.js      (bank 20 materi dan 60 soal)
js/script.js    (logika, DOM, localStorage)
js/auth.js      (gerbang login: semua halaman wajib login dulu)
assets/         (loncy.svg, screenshots/)
```

## Fitur
| Halaman | Isi |
|---|---|
| Beranda | Sapaan Loncy, target XP harian (cincin progres), streak, level, **alarm belajar**, alur metode belajar |
| Materi | Cari real-time, filter 6 kategori, jendela baca (rumus, contoh hitung, tips), tombol Sebelumnya/Berikutnya, tandai selesai (+20 XP), tombol Latihan per topik |
| Kalkulator | n, jumlah, mean, median, modus, min, maks, rentang, Q1, Q3, IQR, variansi, simpangan baku, koefisien variasi, pencilan, regresi tren, rata-rata bergerak, grafik canvas |
| Kuis | Lobi ala PIN, 2 mode (Kuis Seru dan Latihan Santai), 4 tombol jawaban berwarna dengan bentuk, timer 20 detik, poin kecepatan + bonus beruntun, papan skor bot, podium, pembahasan tiap soal, bank soal yang pernah salah |
| Riwayat | Ringkasan skor, 8 lencana, riwayat kuis, tombol latih ulang soal salah |

## Penjelasan fitur JavaScript
- **Manipulasi DOM:** kartu materi, jendela baca, tombol jawaban, papan skor, podium, tabel riwayat, dan lencana semuanya dibuat dengan `createElement` lewat fungsi bantu `h()`. Ada pencarian real-time, filter kategori, dan mode gelap/terang.
- **Validasi form:** nama kuis (wajib, minimal 3 huruf, hanya huruf), data kalkulator (wajib, harus angka, minimal 2), jam alarm (wajib dan berformat JJ:MM), topik "soal salah" (harus ada isinya). Pesan kesalahan tampil di bawah kolom.
- **Kuis:** soal dan pilihan diacak. Poin = 1000 x (1 - waktu terpakai / waktu soal / 2), ditambah bonus 100 per jawaban beruntun (maks 500). Bot memiliki akurasi dan kecepatan berbeda. Soal yang salah masuk bank pengulangan sampai dijawab benar.
- **XP, level, streak:** 10 XP per jawaban benar, 20 XP selesai kuis, 20 XP selesai materi. Target harian 50 XP. Streak bertambah jika belajar di hari berurutan.
- **Alarm belajar:** pengguna memilih jam, lalu `setInterval` memeriksa waktu tiap 15 detik. Saat waktunya tiba dan pengguna belum belajar hari itu, muncul dialog Loncy, bunyi alarm (Web Audio API), dan notifikasi browser jika diizinkan. Ada tombol tunda 10 menit. **Batasan:** website statis hanya dapat berbunyi selama tab StatLab terbuka. Alarm saat browser tertutup memerlukan aplikasi atau server push.
- **localStorage:** tema, suara, nama, materi selesai, XP, streak, alarm, riwayat, dan bank soal salah (semua berawalan `statlab.`).

## Login
Semua halaman dilindungi `js/auth.js`. Pengunjung yang belum login otomatis dialihkan ke `login.html`. Validasi: email berformat benar, kata sandi minimal 6 karakter. Sesi disimpan di `localStorage` (`statlab.sesi`), tombol Keluar ada di header. Ini login sisi klien untuk keperluan proyek (tidak ada verifikasi akun di server).

## Menjalankan
Buka `index.html` di browser, atau deploy ke GitHub Pages / Netlify / Vercel. Perlu internet untuk Google Fonts (Baloo 2 dan Nunito); tanpa internet tampilan memakai font cadangan.

## Screenshot
Hasil akhir Desktop dan Mobile ada di `assets/screenshots/` (`desktop-*.png`, `mobile-*.png`).

## Anggota Kelompok
Fadlun Panigoro, Intan Maulidya Moito, Kelsiya Salsabila Pomalingo, Nur Imam Mohamad, Putri Kartika Abdullah

## Yang masih perlu dilengkapi kelompok
Wireframe/mockup rancangan awal (Tahap 1 pada panduan), lalu ekspor README ini ke PDF (3-5 halaman) bersama screenshot.
