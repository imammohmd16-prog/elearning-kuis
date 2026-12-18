# StatLab - Belajar Statistika Bersama Loncy

**Proyek Akhir Mata Kuliah Pemrograman Website**  
Pengembangan aplikasi web interaktif menggunakan HTML5, CSS3, dan Vanilla JavaScript.  
**Laporan PDF:** [Laporan Proyek Akhir StatLab](docs/Laporan_Proyek_Akhir_StatLab.pdf)

## 1. Deskripsi Aplikasi

StatLab merupakan website pembelajaran Statistika dengan pendekatan *gamification* atau pembelajaran bergaya gim. Aplikasi ini membantu pengguna mempelajari konsep statistika melalui materi ringkas, perhitungan data mandiri, dan kuis interaktif. Pengalaman belajar didampingi oleh maskot Loncy yang terinspirasi dari bentuk kurva lonceng pada distribusi normal.

StatLab menyediakan **20 materi pembelajaran** yang mencakup statistika dasar, statistika deskriptif, peluang, distribusi, inferensi, serta regresi dan tren. Pengguna dapat mengolah data melalui Kalkulator Statistik dan menguji pemahaman melalui Arena Kuis yang memiliki **60 soal**, dua mode permainan, pengatur waktu, sistem poin, dan papan skor dengan empat bot.

Fitur pendukung berupa XP, level, streak belajar, lencana, riwayat kuis, bank soal yang pernah dijawab salah, tema gelap/terang, pengaturan suara, serta alarm belajar dirancang untuk mendorong kebiasaan belajar secara bertahap.

## 2. Tujuan Pengembangan

1. Menyediakan media belajar Statistika yang interaktif dan mudah digunakan.
2. Menyajikan materi dan contoh perhitungan dalam beberapa topik utama Statistika.
3. Membantu pengguna melakukan eksplorasi data melalui kalkulator statistik.
4. Memberikan latihan pemahaman melalui kuis dengan umpan balik dan pembahasan.
5. Menerapkan HTML5, CSS3, manipulasi DOM, validasi formulir, serta penyimpanan data lokal menggunakan `localStorage`.

## 3. Teknologi dan Struktur Proyek

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur dan elemen halaman aplikasi. |
| CSS3 | Tata letak, desain antarmuka, Flexbox, Grid, dan media queries. |
| Vanilla JavaScript | Logika aplikasi, manipulasi DOM, validasi, kuis, dan perhitungan statistik. |
| localStorage | Penyimpanan sesi dan progres belajar pada browser pengguna. |
| Web Audio API | Menghasilkan bunyi alarm dan efek suara. |
| Canvas API | Menggambar grafik pada Kalkulator Statistik. |
| Git dan GitHub | Pengelolaan versi dan penyimpanan kode sumber. |

Proyek dibuat tanpa framework JavaScript maupun framework CSS penuh. Google Fonts digunakan untuk tipografi Baloo 2 dan Nunito.

```text
StatLab/
├── login.html             # Halaman login
├── index.html             # Beranda
├── materi.html            # Daftar dan detail materi
├── kalkulator.html        # Kalkulator Statistik
├── kuis.html              # Arena Kuis
├── riwayat.html           # Riwayat dan lencana
├── css/
│   └── style.css          # Gaya dan responsivitas halaman
├── js/
│   ├── auth.js            # Gerbang login sisi klien
│   ├── data.js            # Bank materi dan soal
│   └── script.js          # Logika, DOM, dan localStorage
├── assets/
│   ├── loncy.svg          # Maskot aplikasi
│   └── screenshots/       # Screenshot hasil implementasi
├── docs/
│   └── wireframes/        # Rancangan/mockup antarmuka
└── README.md              # Dokumentasi proyek
```

Aplikasi memiliki enam halaman HTML yang saling terhubung melalui navigasi: Login, Beranda, Materi, Kalkulator, Kuis, dan Riwayat. Struktur halaman menggunakan elemen semantik HTML5 seperti `header`, `nav`, `main`, `section`, `article`, dan `footer`.

## 4. Rancangan Antarmuka (Wireframe/Mockup)

Rancangan berikut digunakan sebagai acuan visual dalam pengembangan StatLab. Papan rancangan merangkum beberapa halaman dan variasi tampilan aplikasi.

![Papan rancangan antarmuka StatLab](docs/wireframes/wireframe-overview.jpg)

**Rancangan halaman login**

![Rancangan halaman login StatLab](docs/wireframes/wireframe-login.jpg)

**Wireframe lobi kuis pada tampilan mobile**

![Wireframe lobi kuis mobile](docs/wireframes/wireframe-lobi-kuis-mobile.jpg)

## 5. Hasil Implementasi

Antarmuka akhir menggunakan identitas visual ungu, putih, dan kuning, dengan maskot Loncy sebagai elemen pendamping. Tampilan disesuaikan untuk layar desktop dan mobile melalui Flexbox, CSS Grid, dan media queries.

### Tampilan Desktop

![Hasil implementasi StatLab pada desktop](assets/screenshots/desktop-beranda.png)

### Tampilan Mobile

![Hasil implementasi StatLab pada mobile](assets/screenshots/mobile-beranda.png)

Screenshot halaman lain juga tersedia pada folder `assets/screenshots/`, termasuk halaman Materi, Kalkulator, Arena Kuis, dan Riwayat.

## 6. Fitur Aplikasi

| Halaman | Fitur utama |
|---|---|
| **Beranda** | Sapaan Loncy, target XP harian, progres, streak, level, alarm belajar, serta panduan alur belajar. |
| **Materi** | 20 materi dalam enam kategori, pencarian real-time, filter kategori, jendela baca, rumus, contoh hitung, tips, navigasi materi, dan penanda materi selesai. |
| **Kalkulator** | Menghitung jumlah data, mean, median, modus, minimum, maksimum, rentang, Q1, Q3, IQR, variansi sampel, simpangan baku, koefisien variasi, pencilan, regresi tren, rata-rata bergerak, dan grafik. |
| **Arena Kuis** | Lobi dengan PIN, mode Kuis Seru dan Latihan Santai, pilihan topik dan jumlah soal, timer, poin kecepatan, bonus jawaban beruntun, empat bot, pembahasan, serta pengulangan soal yang pernah salah. |
| **Riwayat** | Ringkasan skor, delapan lencana, riwayat kuis, dan fitur latihan ulang soal yang pernah dijawab salah. |
| **Login** | Validasi format email dan panjang kata sandi, pengalihan halaman bagi pengguna yang belum login, serta tombol keluar. |

## 7. Implementasi JavaScript

### 7.1 Manipulasi DOM

JavaScript digunakan untuk memperbarui tampilan sesuai interaksi pengguna. Elemen seperti kartu materi, jendela baca, tombol jawaban, papan skor, podium, tabel riwayat, dan lencana dibuat atau diperbarui secara dinamis menggunakan DOM API. Pencarian materi berjalan secara real-time, filter kategori mengubah materi yang ditampilkan, dan pilihan tema gelap/terang mengubah tampilan aplikasi.

### 7.2 Validasi Formulir

Validasi diterapkan pada beberapa masukan. Form login memeriksa format email dan mensyaratkan kata sandi minimal enam karakter. Lobi kuis memeriksa nama yang tidak kosong, minimal tiga karakter, dan hanya berisi huruf/spasi serta tanda baca yang diizinkan. Kalkulator memeriksa masukan angka, sedangkan formulir alarm memeriksa format waktu. Pesan kesalahan ditampilkan dekat kolom terkait agar pengguna dapat memperbaiki masukan.

### 7.3 Logika Kuis dan Perhitungan Poin

Bank soal dan pilihan jawaban diacak saat permainan dimulai. Pada mode Kuis Seru, pengguna memperoleh poin berdasarkan kecepatan menjawab, dengan tambahan bonus untuk jawaban benar secara beruntun. Jawaban yang salah dapat disimpan ke bank pengulangan. Arena Kuis juga menampilkan pembahasan tiap soal dan papan skor bersama empat bot dengan karakteristik akurasi dan kecepatan berbeda.

### 7.4 XP, Level, Streak, dan Alarm Belajar

Sistem progres mencatat XP, level, target XP harian, dan streak belajar. XP diberikan dari aktivitas menyelesaikan materi, menjawab soal, dan menyelesaikan kuis. Alarm belajar memeriksa waktu secara berkala menggunakan `setInterval`. Ketika waktu alarm tercapai dan pengguna belum belajar pada hari tersebut, aplikasi dapat menampilkan dialog Loncy, memainkan bunyi melalui Web Audio API, dan mengirim notifikasi browser apabila izin telah diberikan. Pengguna dapat menunda alarm selama sepuluh menit.

### 7.5 Penyimpanan Data Lokal

`localStorage` digunakan untuk menyimpan tema, pengaturan suara, nama pengguna, sesi login, materi yang selesai, XP, streak, pengaturan alarm, riwayat kuis, dan daftar soal yang pernah dijawab salah. Kunci penyimpanan aplikasi menggunakan awalan `statlab.`.

## 8. Cara Menjalankan dan Batasan

1. Unduh atau *clone* repository proyek.
2. Buka folder proyek melalui Visual Studio Code.
3. Jalankan `index.html` melalui browser atau gunakan ekstensi Live Server.
4. Masuk melalui halaman login, kemudian gunakan navigasi untuk membuka fitur yang tersedia.

StatLab merupakan aplikasi web statis sisi klien. Login pada proyek ini hanya merupakan gerbang akses berbasis `localStorage` dan **bukan autentikasi akun yang diverifikasi oleh server**. Data progres tersimpan pada browser/perangkat yang digunakan dan tidak otomatis tersinkron ke perangkat lain. Alarm hanya dapat berbunyi ketika tab StatLab tetap terbuka; alarm ketika browser tertutup memerlukan layanan aplikasi atau server push. Google Fonts memerlukan koneksi internet, sedangkan saat offline browser menggunakan font cadangan.

## 9. Anggota Kelompok

1. Fadlun Panigoro
2. Intan Maulidya Moito
3. Kelsiya Salsabila Pomalingo
4. Nur Imam Mohamad
5. Putri Kartika Abdullah

---

**StatLab - Belajar Statistika Bersama Loncy**  
Proyek Akhir Mata Kuliah Pemrograman Website | 2026
