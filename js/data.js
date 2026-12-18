/* StatLab - bank materi dan soal (data murni, tanpa logika) */

const KATEGORI = [
  { nama: "Dasar", warna: "#3BA7FF" },
  { nama: "Deskriptif", warna: "#7B4DFF" },
  { nama: "Peluang", warna: "#FF5A6E" },
  { nama: "Distribusi", warna: "#18B67D" },
  { nama: "Inferensi", warna: "#F59E0B" },
  { nama: "Regresi & Tren", warna: "#E24BA8" }
];

const MATERI = [
  {
    id: 1, kategori: "Dasar", judul: "Pengantar statistika",
    ringkas: "Populasi, sampel, parameter, dan statistik.",
    isi: [
      "Statistika adalah ilmu tentang mengumpulkan, menyajikan, menganalisis, dan menafsirkan data. Statistika deskriptif meringkas data yang ada (tabel, grafik, rata-rata). Statistika inferensial menarik kesimpulan tentang populasi berdasarkan sampel.",
      "Populasi adalah seluruh objek yang diteliti, sampel adalah sebagian populasi yang benar-benar diamati. Angka ringkasan dari populasi disebut parameter, sedangkan dari sampel disebut statistik."
    ],
    rumus: ["Populasi: N, μ (mean), σ (simpangan baku)", "Sampel: n, x̄ (mean), s (simpangan baku)"],
    contoh: { soal: "Survei terhadap 200 dari 5.000 mahasiswa menemukan rata-rata tidur 6,4 jam per hari. Mana populasi, sampel, dan statistiknya?", langkah: ["Populasi = 5.000 mahasiswa (N = 5.000).", "Sampel = 200 mahasiswa yang disurvei (n = 200).", "Statistik = rata-rata sampel, x̄ = 6,4 jam."] },
    tips: "Huruf Yunani (μ, σ) untuk populasi, huruf Latin (x̄, s) untuk sampel."
  },
  {
    id: 2, kategori: "Dasar", judul: "Jenis data dan skala pengukuran",
    ringkas: "Nominal, ordinal, interval, rasio.",
    isi: [
      "Data kualitatif berupa kategori (jurusan, golongan darah), data kuantitatif berupa angka. Data kuantitatif diskrit berasal dari menghitung (jumlah anak), sedangkan kontinu berasal dari mengukur (tinggi badan).",
      "Skala pengukuran menentukan analisis yang boleh dipakai. Nominal hanya membedakan kategori. Ordinal punya urutan tetapi jarak antar tingkat tidak pasti. Interval punya jarak tetap tetapi nol tidak mutlak. Rasio punya jarak tetap dan nol mutlak."
    ],
    rumus: ["Nominal < Ordinal < Interval < Rasio", "(makin kanan, makin banyak operasi matematika yang bermakna)"],
    contoh: { soal: "Tentukan skala: (a) golongan darah, (b) tingkat kepuasan 1 sampai 5, (c) suhu dalam °C, (d) berat badan.", langkah: ["(a) nominal: hanya kategori.", "(b) ordinal: berurutan, jarak tidak pasti.", "(c) interval: 0 °C bukan 'tidak ada suhu'.", "(d) rasio: 0 kg berarti tidak ada berat."] },
    tips: "Tanya diri sendiri: apakah nol berarti 'tidak ada'? Kalau ya, itu rasio."
  },
  {
    id: 3, kategori: "Dasar", judul: "Penyajian data dan tabel frekuensi",
    ringkas: "Menyusun kelas, frekuensi, dan histogram.",
    isi: [
      "Data mentah yang banyak diringkas dalam tabel distribusi frekuensi. Banyak kelas dapat ditentukan dengan aturan Sturges, lalu panjang kelas dihitung dari rentang data dibagi banyak kelas.",
      "Frekuensi relatif menyatakan proporsi data pada suatu kelas. Histogram menggambar frekuensi sebagai batang yang saling menempel karena datanya kontinu, sedangkan diagram batang untuk kategori memiliki jarak antar batang."
    ],
    rumus: ["k = 1 + 3,3 · log10(n)", "p = rentang / k", "f relatif = f / n"],
    contoh: { soal: "Terdapat 40 data dengan rentang 45. Tentukan banyak kelas dan panjang kelas.", langkah: ["k = 1 + 3,3 × log10(40) = 1 + 3,3 × 1,602 ≈ 6,29, dibulatkan 6 kelas.", "p = 45 / 6 = 7,5, dibulatkan ke atas menjadi 8."] },
    tips: "Selalu bulatkan panjang kelas ke atas agar semua data tertampung."
  },
  {
    id: 4, kategori: "Deskriptif", judul: "Mean, median, dan modus",
    ringkas: "Tiga ukuran pemusatan data.",
    isi: [
      "Mean adalah rata-rata hitung: jumlah semua data dibagi banyaknya data. Median adalah nilai tengah setelah data diurutkan (jika n genap, rata-rata dua nilai tengah). Modus adalah nilai yang paling sering muncul.",
      "Mean sensitif terhadap pencilan karena memakai semua nilai. Median lebih tahan pencilan sehingga cocok untuk data miring seperti pendapatan atau harga rumah."
    ],
    rumus: ["x̄ = Σx / n", "Median = x((n+1)/2) untuk n ganjil", "Median = rata-rata x(n/2) dan x(n/2 + 1) untuk n genap"],
    contoh: { soal: "Tentukan mean, median, dan modus dari 4, 8, 6, 5, 3, 8.", langkah: ["Mean = (4+8+6+5+3+8) / 6 = 34 / 6 ≈ 5,67.", "Urut: 3, 4, 5, 6, 8, 8. n = 6 (genap), median = (5+6)/2 = 5,5.", "Modus = 8 (muncul dua kali)."] },
    tips: "Ada pencilan ekstrem? Laporkan median di samping mean."
  },
  {
    id: 5, kategori: "Deskriptif", judul: "Ukuran penyebaran",
    ringkas: "Rentang, variansi, simpangan baku, koefisien variasi.",
    isi: [
      "Dua kelompok data bisa punya mean sama tetapi sebaran berbeda. Rentang adalah maks dikurangi min. Variansi adalah rata-rata kuadrat simpangan data dari mean, dan simpangan baku adalah akarnya sehingga satuannya sama dengan data.",
      "Untuk sampel, pembaginya n − 1 (koreksi Bessel) agar penaksir variansi populasi tidak bias. Koefisien variasi membandingkan sebaran data yang satuan atau skalanya berbeda."
    ],
    rumus: ["s² = Σ(x − x̄)² / (n − 1)", "s = √s²", "KV = (s / x̄) × 100%"],
    contoh: { soal: "Hitung variansi dan simpangan baku sampel dari 2, 4, 4, 4, 5, 5, 7, 9.", langkah: ["Mean = 40 / 8 = 5.", "Kuadrat selisih: 9, 1, 1, 1, 0, 0, 4, 16, jumlahnya 32.", "s² = 32 / 7 ≈ 4,571 dan s ≈ 2,138.", "(Jika data ini populasi: σ² = 32 / 8 = 4 dan σ = 2.)"] },
    tips: "Simpangan baku kecil = data berkumpul dekat mean (homogen)."
  },
  {
    id: 6, kategori: "Deskriptif", judul: "Kuartil, IQR, dan boxplot",
    ringkas: "Membagi data jadi empat bagian dan mendeteksi pencilan.",
    isi: [
      "Kuartil membagi data terurut menjadi empat bagian sama banyak: Q1 (25%), Q2 (median), Q3 (75%). Rentang antarkuartil IQR = Q3 − Q1 menunjukkan sebaran 50% data di tengah.",
      "Boxplot menggambar kotak dari Q1 ke Q3 dengan garis di median. Nilai di luar pagar Q1 − 1,5·IQR dan Q3 + 1,5·IQR dianggap pencilan. StatLab memakai interpolasi linear (sama dengan QUARTILE.INC di Excel); buku lain kadang memakai metode berbeda sehingga selisihnya kecil."
    ],
    rumus: ["Posisi kuantil q = 1 + (n − 1)·q", "IQR = Q3 − Q1", "Pagar bawah = Q1 − 1,5·IQR; pagar atas = Q3 + 1,5·IQR"],
    contoh: { soal: "Data: 2, 4, 5, 7, 8, 9, 11, 12, 30. Tentukan Q1, Q3, IQR, dan pencilan.", langkah: ["n = 9. Posisi Q1 = 1 + 8(0,25) = 3, jadi Q1 = 5. Posisi Q3 = 1 + 8(0,75) = 7, jadi Q3 = 11.", "IQR = 11 − 5 = 6.", "Pagar atas = 11 + 1,5×6 = 20, pagar bawah = 5 − 9 = −4.", "30 > 20, jadi 30 adalah pencilan."] },
    tips: "Coba di Kalkulator: masukkan data di atas dan lihat Q1, Q3, IQR."
  },
  {
    id: 7, kategori: "Deskriptif", judul: "Bentuk distribusi data",
    ringkas: "Simetris, menceng kanan, dan menceng kiri.",
    isi: [
      "Distribusi simetris memiliki mean ≈ median ≈ modus. Distribusi menceng kanan (positif) punya ekor panjang ke kanan sehingga mean > median > modus. Menceng kiri (negatif) kebalikannya: mean < median < modus.",
      "Ekor ditarik oleh pencilan, dan mean ikut tertarik lebih jauh dibanding median. Itulah sebabnya pendapatan, harga rumah, dan waktu tunggu umumnya menceng kanan."
    ],
    rumus: ["Sk = 3(x̄ − median) / s", "Sk > 0 menceng kanan, Sk < 0 menceng kiri, Sk ≈ 0 simetris"],
    contoh: { soal: "Mean = 70, median = 65, s = 10. Bagaimana bentuk distribusinya?", langkah: ["Sk = 3(70 − 65) / 10 = 1,5.", "Sk positif, jadi distribusi menceng kanan."] },
    tips: "Mean 'lari' ke arah ekor. Lihat posisi mean terhadap median untuk menebak bentuknya."
  },
  {
    id: 8, kategori: "Peluang", judul: "Peluang dasar",
    ringkas: "Ruang sampel, komplemen, aturan tambah dan kali.",
    isi: [
      "Peluang kejadian A adalah banyak hasil yang diinginkan dibagi banyak seluruh hasil yang sama mungkin. Nilainya selalu antara 0 dan 1. Peluang komplemen A adalah 1 dikurangi peluang A.",
      "Aturan tambah dipakai untuk 'A atau B', aturan kali untuk 'A dan B'. Jika A dan B saling bebas, peluang keduanya terjadi adalah hasil kali peluang masing-masing."
    ],
    rumus: ["P(A) = n(A) / n(S)", "P(A') = 1 − P(A)", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "Saling bebas: P(A ∩ B) = P(A)·P(B)"],
    contoh: { soal: "Satu dadu dilempar. Berapa peluang muncul angka genap atau lebih dari 4?", langkah: ["Genap = {2, 4, 6}, lebih dari 4 = {5, 6}, irisan = {6}.", "P = 3/6 + 2/6 − 1/6 = 4/6 = 2/3."] },
    tips: "Soal berbunyi 'paling sedikit satu'? Coba pakai komplemen: 1 − P(tidak ada)."
  },
  {
    id: 9, kategori: "Peluang", judul: "Peluang bersyarat dan Bayes",
    ringkas: "Memperbarui peluang setelah ada informasi baru.",
    isi: [
      "Peluang bersyarat P(A|B) adalah peluang A jika B sudah diketahui terjadi. Informasi B mempersempit ruang sampel menjadi hanya B.",
      "Teorema Bayes membalik arah syarat: dari P(B|A) menjadi P(A|B). Ini penting pada tes diagnostik, karena tes yang akurat tetap bisa menghasilkan banyak positif palsu jika penyakitnya langka."
    ],
    rumus: ["P(A|B) = P(A ∩ B) / P(B)", "P(A|B) = P(B|A)·P(A) / P(B)"],
    contoh: { soal: "Prevalensi penyakit 1%. Tes mendeteksi 90% orang sakit, tetapi 5% orang sehat juga positif. Jika hasil positif, berapa peluang benar-benar sakit?", langkah: ["P(positif) = 0,9×0,01 + 0,05×0,99 = 0,009 + 0,0495 = 0,0585.", "P(sakit | positif) = 0,009 / 0,0585 ≈ 0,154 atau sekitar 15,4%."] },
    tips: "Peluang awal (prior) yang kecil membuat hasil positif sering berasal dari orang sehat."
  },
  {
    id: 10, kategori: "Peluang", judul: "Permutasi dan kombinasi",
    ringkas: "Menghitung banyak cara menyusun dan memilih.",
    isi: [
      "Permutasi menghitung susunan yang memperhatikan urutan (juara 1, 2, 3). Kombinasi menghitung pilihan tanpa memperhatikan urutan (memilih 3 anggota tim).",
      "Banyak cara menyusun n objek adalah n faktorial. Kombinasi selalu lebih sedikit atau sama dengan permutasi karena urutan diabaikan."
    ],
    rumus: ["n! = n·(n−1)·…·1", "P(n, r) = n! / (n − r)!", "C(n, r) = n! / (r!(n − r)!)"],
    contoh: { soal: "Dari 5 orang, berapa cara memilih 3 anggota tim dan berapa cara memilih ketua, sekretaris, bendahara?", langkah: ["Anggota tim (urutan tak penting): C(5,3) = 5!/(3!·2!) = 10.", "Ketua, sekretaris, bendahara (urutan penting): P(5,3) = 5!/2! = 60."] },
    tips: "Urutan penting? Permutasi. Hanya kelompok? Kombinasi."
  },
  {
    id: 11, kategori: "Distribusi", judul: "Distribusi binomial",
    ringkas: "Banyak sukses dalam n percobaan bebas.",
    isi: [
      "Distribusi binomial berlaku jika ada n percobaan tetap, tiap percobaan hanya dua hasil (sukses atau gagal), peluang sukses p konstan, dan percobaan saling bebas.",
      "Peluang tepat k sukses dihitung dengan rumus binomial. Rata-rata banyak sukses adalah np dan variansinya np(1 − p)."
    ],
    rumus: ["P(X = k) = C(n,k)·p^k·(1−p)^(n−k)", "E(X) = n·p", "Var(X) = n·p·(1−p)"],
    contoh: { soal: "Lima soal pilihan ganda 4 opsi dijawab dengan menebak. Berapa peluang tepat 2 benar?", langkah: ["n = 5, p = 0,25, k = 2.", "C(5,2) = 10; 0,25² = 0,0625; 0,75³ = 0,421875.", "P = 10 × 0,0625 × 0,421875 ≈ 0,2637.", "Harapan benar = 5 × 0,25 = 1,25 soal."] },
    tips: "Periksa empat syarat dulu sebelum memakai binomial."
  },
  {
    id: 12, kategori: "Distribusi", judul: "Distribusi normal dan skor z",
    ringkas: "Kurva lonceng dan aturan 68-95-99,7.",
    isi: [
      "Distribusi normal berbentuk lonceng simetris dengan mean, median, dan modus berimpit. Aturan empiris: sekitar 68% data dalam ±1σ, 95% dalam ±2σ, dan 99,7% dalam ±3σ dari mean.",
      "Skor z mengubah nilai asli menjadi jarak dari mean dalam satuan simpangan baku sehingga nilai dari skala berbeda dapat dibandingkan. Peluang diperoleh dari tabel z atau fungsi distribusi kumulatif."
    ],
    rumus: ["z = (x − μ) / σ", "P(−1,96 < Z < 1,96) ≈ 0,95"],
    contoh: { soal: "Nilai ujian berdistribusi normal dengan μ = 70 dan σ = 10. Berapa skor z untuk nilai 85 dan perkiraan persentase peserta di bawahnya?", langkah: ["z = (85 − 70) / 10 = 1,5.", "P(Z < 1,5) ≈ 0,9332, sehingga sekitar 93,3% peserta mendapat nilai di bawah 85."] },
    tips: "z negatif berarti di bawah mean, z positif di atas mean."
  },
  {
    id: 13, kategori: "Distribusi", judul: "Distribusi sampling dan Teorema Limit Pusat",
    ringkas: "Mengapa rata-rata sampel bisa diprediksi.",
    isi: [
      "Jika kita mengambil banyak sampel berukuran n dan menghitung rata-ratanya, rata-rata itu membentuk distribusi sampling. Nilai tengahnya sama dengan μ dan sebarannya disebut galat baku (standard error).",
      "Teorema Limit Pusat: untuk n yang cukup besar (umumnya n ≥ 30), distribusi rata-rata sampel mendekati normal, apa pun bentuk distribusi populasinya. Makin besar n, makin kecil galat bakunya."
    ],
    rumus: ["μ(x̄) = μ", "SE = σ / √n"],
    contoh: { soal: "Populasi memiliki σ = 12. Berapa galat baku rata-rata dari sampel n = 36? Jika n dijadikan 144?", langkah: ["n = 36: SE = 12 / √36 = 12 / 6 = 2.", "n = 144: SE = 12 / 12 = 1. Sampel 4 kali lebih besar membuat SE setengahnya."] },
    tips: "Akar n itu penting: ingin galat setengah, sampel harus empat kali lipat."
  },
  {
    id: 14, kategori: "Inferensi", judul: "Selang kepercayaan",
    ringkas: "Rentang nilai yang masuk akal untuk parameter.",
    isi: [
      "Selang kepercayaan memberi rentang taksiran untuk parameter populasi, misalnya mean. Bentuknya: taksiran ± nilai kritis × galat baku.",
      "Tingkat kepercayaan 95% artinya jika prosedur ini diulang berkali-kali, sekitar 95% selang yang dihasilkan akan memuat parameter sebenarnya. Selang lebih lebar jika tingkat kepercayaan dinaikkan atau sampel diperkecil."
    ],
    rumus: ["x̄ ± z · s/√n", "z (90%) = 1,645; z (95%) = 1,96; z (99%) = 2,576"],
    contoh: { soal: "x̄ = 50, s = 10, n = 100. Buat selang kepercayaan 95% untuk μ.", langkah: ["SE = 10 / √100 = 1.", "Batas = 50 ± 1,96 × 1 = 50 ± 1,96.", "Selang: (48,04 ; 51,96)."] },
    tips: "Jangan tulis 'peluang μ di selang ini 95%'. μ itu tetap, yang acak adalah selangnya."
  },
  {
    id: 15, kategori: "Inferensi", judul: "Uji hipotesis",
    ringkas: "H0, H1, p-value, dan jenis galat.",
    isi: [
      "Uji hipotesis memutuskan apakah bukti sampel cukup kuat menolak H0 (tidak ada efek atau perbedaan) demi H1 (dugaan peneliti). Langkahnya: rumuskan H0 dan H1, tetapkan α, hitung statistik uji, hitung p-value, lalu ambil keputusan.",
      "Jika p-value lebih kecil dari α, tolak H0. Gagal menolak H0 bukan berarti H0 pasti benar. Galat tipe I adalah menolak H0 yang benar (peluangnya α), galat tipe II adalah gagal menolak H0 yang salah (peluangnya β)."
    ],
    rumus: ["Tolak H0 jika p-value < α", "z = (x̄ − μ0) / (σ/√n)", "Uji dua arah: H1 berbentuk μ ≠ μ0"],
    contoh: { soal: "H0: μ = 50. Sampel n = 100 memberi x̄ = 52 dengan σ = 10. Uji dua arah pada α = 0,05.", langkah: ["z = (52 − 50) / (10/√100) = 2 / 1 = 2,0.", "p-value dua arah = 2 × (1 − 0,9772) ≈ 0,0455.", "0,0455 < 0,05, jadi tolak H0: ada bukti rata-rata berbeda dari 50."] },
    tips: "Ditolak atau tidaknya H0 selalu dibandingkan dengan α yang ditetapkan sebelum melihat data."
  },
  {
    id: 16, kategori: "Inferensi", judul: "Uji-t",
    ringkas: "Menguji mean ketika σ populasi tidak diketahui.",
    isi: [
      "Uji-t dipakai saat simpangan baku populasi tidak diketahui sehingga diganti s dari sampel, terutama untuk sampel kecil. Distribusi t mirip normal tetapi ekornya lebih tebal, dan bergantung pada derajat bebas db = n − 1.",
      "Keputusan diambil dengan membandingkan |t| dengan nilai kritis tabel t, atau membandingkan p-value dengan α. Untuk dua kelompok independen, uji-t dua sampel membandingkan dua mean."
    ],
    rumus: ["t = (x̄ − μ0) / (s/√n)", "db = n − 1"],
    contoh: { soal: "n = 16, x̄ = 105, s = 8, H0: μ = 100. Uji dua arah α = 0,05 (t kritis db 15 = 2,131).", langkah: ["SE = 8 / √16 = 2.", "t = (105 − 100) / 2 = 2,5.", "|t| = 2,5 > 2,131, jadi tolak H0."] },
    tips: "Makin besar n, distribusi t makin mirip distribusi normal."
  },
  {
    id: 17, kategori: "Inferensi", judul: "Uji chi-square",
    ringkas: "Menguji kecocokan dan independensi data kategorik.",
    isi: [
      "Uji chi-square (χ²) membandingkan frekuensi pengamatan O dengan frekuensi harapan E. Uji kecocokan menanyakan apakah data sesuai distribusi tertentu, uji independensi menanyakan apakah dua variabel kategorik saling berhubungan.",
      "Semakin besar selisih O dan E, semakin besar χ². Jika χ² melebihi nilai kritis (pada db tertentu) maka H0 ditolak."
    ],
    rumus: ["χ² = Σ (O − E)² / E", "db kecocokan = k − 1", "db independensi = (baris − 1)(kolom − 1)"],
    contoh: { soal: "Dadu dilempar 60 kali dengan hasil mata 1 sampai 6: 8, 12, 9, 11, 10, 10. Apakah dadu seimbang pada α = 0,05 (χ² kritis db 5 = 11,07)?", langkah: ["E = 60/6 = 10 untuk tiap mata.", "χ² = (4 + 4 + 1 + 1 + 0 + 0) / 10 = 1,0.", "1,0 < 11,07, gagal menolak H0: tidak ada bukti dadu tidak seimbang."] },
    tips: "Syarat umum: frekuensi harapan tiap sel sebaiknya minimal 5."
  },
  {
    id: 18, kategori: "Regresi & Tren", judul: "Korelasi",
    ringkas: "Kekuatan dan arah hubungan linear dua variabel.",
    isi: [
      "Koefisien korelasi Pearson r bernilai −1 sampai 1. Tanda menunjukkan arah, besarnya menunjukkan kekuatan hubungan linear. Nilai mendekati 0 berarti hampir tidak ada hubungan linear.",
      "r kuadrat (koefisien determinasi) menyatakan proporsi variasi y yang dijelaskan oleh x. Korelasi tidak membuktikan sebab-akibat, karena bisa ada variabel ketiga yang memengaruhi keduanya."
    ],
    rumus: ["r = Sxy / √(Sxx · Syy)", "Sxy = Σ(x − x̄)(y − ȳ)", "Sxx = Σ(x − x̄)²"],
    contoh: { soal: "x: 1, 2, 3, 4, 5 dan y: 2, 4, 5, 4, 5. Hitung r.", langkah: ["x̄ = 3, ȳ = 4.", "Sxy = 4 + 0 + 0 + 0 + 2 = 6; Sxx = 10; Syy = 4 + 0 + 1 + 0 + 1 = 6.", "r = 6 / √(10 × 6) = 6 / 7,746 ≈ 0,775 (korelasi positif kuat), r² = 0,6."] },
    tips: "Selalu buat diagram pencar. r bisa menipu jika hubungannya melengkung."
  },
  {
    id: 19, kategori: "Regresi & Tren", judul: "Regresi linear sederhana",
    ringkas: "Garis terbaik untuk memprediksi y dari x.",
    isi: [
      "Regresi linear sederhana mencari garis ŷ = a + bx yang meminimalkan jumlah kuadrat galat. Kemiringan b adalah perubahan rata-rata y untuk kenaikan 1 unit x, sedangkan a adalah nilai prediksi ketika x = 0.",
      "Garis hanya layak dipakai untuk memprediksi di dalam rentang data. Prediksi jauh di luar rentang disebut ekstrapolasi dan berisiko menyesatkan."
    ],
    rumus: ["b = Sxy / Sxx", "a = ȳ − b·x̄", "ŷ = a + b·x"],
    contoh: { soal: "Pakai data materi korelasi (x: 1..5, y: 2, 4, 5, 4, 5). Tentukan persamaan regresi dan prediksi untuk x = 6.", langkah: ["b = 6 / 10 = 0,6.", "a = 4 − 0,6 × 3 = 2,2.", "ŷ = 2,2 + 0,6x. Untuk x = 6: ŷ = 2,2 + 3,6 = 5,8 (sedikit ekstrapolasi)."] },
    tips: "Cek R² juga: garis dengan R² rendah bukan penjelas yang baik."
  },
  {
    id: 20, kategori: "Regresi & Tren", judul: "Membaca tren dan rata-rata bergerak",
    ringkas: "Arah data dari waktu ke waktu.",
    isi: [
      "Data deret waktu diamati dari arah umum (naik, turun, mendatar), pola berulang (musiman), dan lonjakan tak biasa. Garis tren linear y = a + b·t merangkum arah umum; b adalah perubahan rata-rata per periode.",
      "Rata-rata bergerak menghaluskan fluktuasi jangka pendek dengan merata-ratakan beberapa periode berurutan. Makin banyak periode, makin halus garisnya tetapi makin lambat bereaksi."
    ],
    rumus: ["y = a + b·t", "MA3(t) = (y[t−2] + y[t−1] + y[t]) / 3"],
    contoh: { soal: "Data 10, 12, 11, 15, 14 pada t = 1 sampai 5. Hitung rata-rata bergerak 3 periode dan kemiringan tren.", langkah: ["MA3: (10+12+11)/3 = 11; (12+11+15)/3 = 12,67; (11+15+14)/3 = 13,33.", "ȳ = 12,4; Sxy = 11; Sxx = 10, maka b = 1,1 dan a = 12,4 − 1,1×3 = 9,1.", "Tren naik rata-rata 1,1 per periode. Cek hasilnya di halaman Kalkulator."] },
    tips: "Coba tempel data ini di Kalkulator dan bandingkan dengan hitungan manualmu."
  }
];

/* m = id materi, k = indeks jawaban benar, p = pembahasan */
const SOAL = [
  { m: 1, t: "Seluruh objek yang menjadi sasaran penelitian disebut...", o: ["Sampel", "Populasi", "Parameter", "Statistik"], k: 1, p: "Populasi adalah keseluruhan objek yang diteliti. Sampel hanyalah sebagian dari populasi." },
  { m: 1, t: "Rata-rata tinggi dari 50 mahasiswa yang dipilih acak dari satu universitas merupakan...", o: ["Parameter", "Statistik", "Populasi", "Variabel"], k: 1, p: "Angka yang dihitung dari sampel disebut statistik. Parameter dihitung dari seluruh populasi." },
  { m: 1, t: "Cabang statistika yang menarik kesimpulan tentang populasi dari sampel adalah...", o: ["Statistika deskriptif", "Statistika inferensial", "Statistika tabulasi", "Statistika grafis"], k: 1, p: "Statistika inferensial memakai sampel untuk menyimpulkan populasi." },

  { m: 2, t: "Tingkat kepuasan (sangat tidak puas sampai sangat puas) termasuk skala...", o: ["Nominal", "Ordinal", "Interval", "Rasio"], k: 1, p: "Ada urutan, tetapi jarak antar tingkat tidak pasti sama. Itu ciri skala ordinal." },
  { m: 2, t: "Suhu dalam derajat Celsius termasuk skala...", o: ["Nominal", "Ordinal", "Interval", "Rasio"], k: 2, p: "Jaraknya tetap, tetapi 0 °C bukan berarti tidak ada suhu (nol tidak mutlak), jadi interval." },
  { m: 2, t: "Jumlah anak dalam sebuah keluarga adalah data...", o: ["Kualitatif", "Kuantitatif diskrit", "Kuantitatif kontinu", "Nominal"], k: 1, p: "Jumlah anak diperoleh dengan menghitung dan berupa bilangan bulat, yaitu data diskrit." },

  { m: 3, t: "Untuk n = 100, banyak kelas menurut aturan Sturges mendekati...", o: ["5", "6", "8", "10"], k: 2, p: "k = 1 + 3,3 × log10(100) = 1 + 3,3 × 2 = 7,6, dibulatkan menjadi 8." },
  { m: 3, t: "Rentang data 60 dibagi menjadi 6 kelas. Panjang tiap kelas adalah...", o: ["6", "10", "12", "36"], k: 1, p: "p = rentang / k = 60 / 6 = 10." },
  { m: 3, t: "Suatu kelas memiliki frekuensi 12 dari total 48 data. Frekuensi relatifnya...", o: ["0,125", "0,25", "0,5", "4"], k: 1, p: "f relatif = 12 / 48 = 0,25." },

  { m: 4, t: "Rata-rata dari 5, 7, 8, 10, 10 adalah...", o: ["7", "8", "8,5", "10"], k: 1, p: "Jumlah = 40, dibagi 5 data = 8." },
  { m: 4, t: "Median dari 12, 3, 9, 7 adalah...", o: ["7", "8", "9", "10,5"], k: 1, p: "Urutkan: 3, 7, 9, 12. n genap, median = (7 + 9) / 2 = 8." },
  { m: 4, t: "Pada data 3, 5, 5, 6, 100, ukuran pemusatan yang paling tahan terhadap pencilan adalah...", o: ["Mean", "Median", "Jumlah", "Rentang"], k: 1, p: "Median hanya bergantung pada urutan, sehingga nilai 100 tidak menariknya seperti mean." },

  { m: 5, t: "Variansi sampel dihitung dengan pembagi...", o: ["n", "n − 1", "n + 1", "2n"], k: 1, p: "Pembagi n − 1 (koreksi Bessel) membuat penaksir variansi populasi tidak bias." },
  { m: 5, t: "Jika variansi suatu data adalah 25, simpangan bakunya adalah...", o: ["5", "12,5", "50", "625"], k: 0, p: "Simpangan baku adalah akar variansi: √25 = 5." },
  { m: 5, t: "Kelompok A dan B memiliki mean sama. Simpangan baku A = 2 dan B = 8. Kelompok yang datanya lebih homogen adalah...", o: ["A", "B", "Sama saja", "Tidak bisa ditentukan"], k: 0, p: "Simpangan baku lebih kecil berarti data lebih berkumpul di sekitar mean, jadi A lebih homogen." },

  { m: 6, t: "Pada data terurut 1, 3, 5, 7, 9, nilai Q2 (median) adalah...", o: ["3", "5", "7", "9"], k: 1, p: "Nilai tengah dari lima data terurut adalah data ke-3, yaitu 5." },
  { m: 6, t: "Jika Q1 = 20 dan Q3 = 50, maka IQR adalah...", o: ["30", "35", "70", "15"], k: 0, p: "IQR = Q3 − Q1 = 50 − 20 = 30." },
  { m: 6, t: "Dengan Q1 = 20 dan Q3 = 50, nilai 100 termasuk...", o: ["Pencilan, karena melebihi 95", "Bukan pencilan, pagar atasnya 120", "Pencilan bawah", "Tidak dapat ditentukan"], k: 0, p: "Pagar atas = Q3 + 1,5·IQR = 50 + 1,5×30 = 95. Karena 100 > 95, nilai itu pencilan." },

  { m: 7, t: "Pada distribusi menceng kanan (positif), urutan ukuran pemusatannya biasanya...", o: ["mean > median > modus", "mean < median < modus", "mean = median = modus", "median > mean > modus"], k: 0, p: "Ekor panjang di kanan menarik mean ke kanan paling jauh." },
  { m: 7, t: "Mean = 70, median = 65, s = 10. Koefisien kemencengan Pearson 3(mean − median)/s adalah...", o: ["0,5", "1,5", "−1,5", "15"], k: 1, p: "3(70 − 65) / 10 = 1,5 (positif, menceng kanan)." },
  { m: 7, t: "Distribusi pendapatan penduduk biasanya berbentuk...", o: ["Simetris", "Menceng kanan", "Menceng kiri", "Seragam"], k: 1, p: "Sedikit orang berpendapatan sangat tinggi menciptakan ekor panjang ke kanan." },

  { m: 8, t: "Peluang muncul angka genap pada satu lemparan dadu adalah...", o: ["1/6", "1/3", "1/2", "2/3"], k: 2, p: "Genap = {2, 4, 6}, jadi 3/6 = 1/2." },
  { m: 8, t: "Jika P(A) = 0,3, maka peluang komplemen A adalah...", o: ["0,3", "0,7", "1,3", "0,03"], k: 1, p: "P(A') = 1 − 0,3 = 0,7." },
  { m: 8, t: "A dan B saling bebas dengan P(A) = 0,5 dan P(B) = 0,4. Maka P(A ∩ B) =", o: ["0,9", "0,2", "0,1", "0,45"], k: 1, p: "Saling bebas: P(A ∩ B) = 0,5 × 0,4 = 0,2." },

  { m: 9, t: "Rumus peluang bersyarat P(A|B) adalah...", o: ["P(A ∩ B) / P(B)", "P(A ∩ B) / P(A)", "P(A) · P(B)", "P(A) + P(B)"], k: 0, p: "P(A|B) = P(A ∩ B) / P(B): irisan dibagi peluang kejadian yang sudah diketahui." },
  { m: 9, t: "Di sebuah kelas, 60% lulus Kalkulus dan 30% lulus Kalkulus sekaligus Statistika. Peluang lulus Statistika bagi yang lulus Kalkulus adalah...", o: ["0,18", "0,5", "0,9", "0,3"], k: 1, p: "0,30 / 0,60 = 0,5." },
  { m: 9, t: "Pada penyakit langka, hasil tes positif belum tentu berarti sakit karena...", o: ["Tes selalu salah", "Orang sehat sangat banyak sehingga positif palsunya pun banyak", "Peluang sakit selalu 50%", "Teorema Bayes tidak berlaku"], k: 1, p: "Dengan prevalensi rendah, positif palsu dari populasi sehat yang besar bisa melebihi positif benar." },

  { m: 10, t: "Nilai C(5, 2) adalah...", o: ["5", "10", "20", "60"], k: 1, p: "C(5,2) = 5! / (2!·3!) = 10." },
  { m: 10, t: "Banyak cara menyusun juara 1, 2, dan 3 dari 6 peserta adalah...", o: ["20", "60", "120", "216"], k: 2, p: "Urutan penting: P(6,3) = 6×5×4 = 120." },
  { m: 10, t: "Perbedaan utama permutasi dan kombinasi terletak pada...", o: ["Jumlah objek", "Diperhatikan atau tidaknya urutan", "Besar peluang", "Jenis data"], k: 1, p: "Permutasi memperhatikan urutan, kombinasi tidak." },

  { m: 11, t: "Yang BUKAN syarat distribusi binomial adalah...", o: ["Banyak percobaan tetap", "Peluang sukses berubah di tiap percobaan", "Setiap percobaan dua hasil", "Percobaan saling bebas"], k: 1, p: "Pada binomial, peluang sukses p harus tetap pada semua percobaan." },
  { m: 11, t: "X ~ Binomial(n = 10, p = 0,3). Nilai harapan E(X) adalah...", o: ["0,3", "3", "7", "2,1"], k: 1, p: "E(X) = n·p = 10 × 0,3 = 3." },
  { m: 11, t: "X ~ Binomial(n = 5, p = 0,5). P(X = 2) adalah...", o: ["0,25", "0,3125", "0,5", "0,125"], k: 1, p: "C(5,2) × 0,5⁵ = 10 / 32 = 0,3125." },

  { m: 12, t: "Pada distribusi normal, sekitar berapa persen data berada dalam ±2 simpangan baku dari mean?", o: ["68%", "95%", "99,7%", "50%"], k: 1, p: "Aturan empiris: 68% pada ±1σ, 95% pada ±2σ, 99,7% pada ±3σ." },
  { m: 12, t: "μ = 60, σ = 8, dan x = 76. Skor z-nya adalah...", o: ["1", "2", "16", "0,5"], k: 1, p: "z = (76 − 60) / 8 = 2." },
  { m: 12, t: "Skor z = −1,5 berarti data tersebut...", o: ["1,5 simpangan baku di bawah mean", "1,5 simpangan baku di atas mean", "1,5 satuan di bawah mean", "Bernilai negatif"], k: 0, p: "Tanda negatif berarti di bawah mean, dan angka 1,5 dihitung dalam satuan simpangan baku." },

  { m: 13, t: "Populasi dengan σ = 20 diambil sampel n = 100. Galat baku rata-rata sampel adalah...", o: ["20", "2", "0,2", "200"], k: 1, p: "SE = σ / √n = 20 / 10 = 2." },
  { m: 13, t: "Teorema Limit Pusat menyatakan distribusi rata-rata sampel untuk n besar mendekati...", o: ["Seragam", "Normal", "Binomial", "Eksponensial"], k: 1, p: "Untuk n cukup besar, rata-rata sampel mendekati normal apa pun bentuk populasinya." },
  { m: 13, t: "Jika ukuran sampel dijadikan 4 kali lipat, galat baku menjadi...", o: ["4 kali lipat", "2 kali lipat", "Setengahnya", "Seperempatnya"], k: 2, p: "SE = σ/√n. Dengan n × 4, akarnya × 2, sehingga SE menjadi setengah." },

  { m: 14, t: "Nilai z untuk selang kepercayaan 95% adalah...", o: ["1,645", "1,96", "2,576", "1,28"], k: 1, p: "z = 1,96 memotong 2,5% di tiap ekor." },
  { m: 14, t: "x̄ = 80 dan SE = 2. Selang kepercayaan 95% adalah sekitar...", o: ["(78,00 ; 82,00)", "(76,08 ; 83,92)", "(74,00 ; 86,00)", "(77,50 ; 82,50)"], k: 1, p: "80 ± 1,96×2 = 80 ± 3,92, yaitu (76,08 ; 83,92)." },
  { m: 14, t: "Jika tingkat kepercayaan dinaikkan dari 95% ke 99% dengan n tetap, selangnya...", o: ["Makin sempit", "Makin lebar", "Tetap", "Menjadi satu titik"], k: 1, p: "Nilai kritis z naik (1,96 menjadi 2,576), sehingga selang makin lebar." },

  { m: 15, t: "Galat tipe I adalah...", o: ["Menolak H0 yang benar", "Gagal menolak H0 yang salah", "Menerima H1 yang benar", "Salah menghitung"], k: 0, p: "Galat tipe I: menolak H0 padahal H0 benar. Peluangnya α." },
  { m: 15, t: "Diperoleh p-value = 0,03 dengan α = 0,01. Keputusannya...", o: ["Tolak H0", "Gagal menolak H0", "H0 pasti benar", "Ulangi dengan sampel lain"], k: 1, p: "0,03 > 0,01 sehingga bukti belum cukup untuk menolak H0." },
  { m: 15, t: "Hipotesis alternatif H1: μ ≠ 50 menghasilkan uji...", o: ["Satu arah kanan", "Satu arah kiri", "Dua arah", "Tanpa arah, tidak berlaku"], k: 2, p: "Tanda ≠ berarti menyimpang ke kedua sisi, jadi uji dua arah." },

  { m: 16, t: "Derajat bebas uji-t satu sampel dengan n = 25 adalah...", o: ["25", "24", "26", "23"], k: 1, p: "db = n − 1 = 24." },
  { m: 16, t: "x̄ = 105, μ0 = 100, s = 10, n = 25. Statistik t-nya adalah...", o: ["0,5", "2,5", "5", "0,25"], k: 1, p: "SE = 10/√25 = 2. t = (105 − 100) / 2 = 2,5." },
  { m: 16, t: "Uji-t dipakai terutama ketika...", o: ["σ populasi diketahui", "σ populasi tidak diketahui dan diganti s", "Data kategorik", "Hanya ada satu data"], k: 1, p: "Uji-t memakai s sebagai pengganti σ yang tidak diketahui." },

  { m: 17, t: "Rumus statistik chi-square adalah...", o: ["Σ (O − E)² / E", "Σ (O − E) / E", "Σ (O − E)² / O", "Σ O·E"], k: 0, p: "χ² = Σ (O − E)² / E: kuadrat selisih dibagi frekuensi harapan." },
  { m: 17, t: "Pada tabel kontingensi 3 baris × 4 kolom, derajat bebas uji independensi adalah...", o: ["12", "6", "7", "5"], k: 1, p: "db = (3 − 1)(4 − 1) = 6." },
  { m: 17, t: "Uji chi-square dipakai untuk data...", o: ["Frekuensi kategori", "Hanya data rasio kontinu", "Satu pengamatan", "Deret waktu"], k: 0, p: "Chi-square membandingkan frekuensi pengamatan dan harapan pada data kategorik." },

  { m: 18, t: "Nilai r yang MUSTAHIL terjadi adalah...", o: ["0,85", "−1", "1,2", "0"], k: 2, p: "r selalu berada pada rentang −1 sampai 1." },
  { m: 18, t: "Jika r = 0,8 maka koefisien determinasi r² adalah...", o: ["0,8", "0,64", "0,4", "0,16"], k: 1, p: "r² = 0,8 × 0,8 = 0,64, artinya 64% variasi y dijelaskan x." },
  { m: 18, t: "Penjualan es krim dan kasus tenggelam berkorelasi tinggi. Simpulan paling tepat...", o: ["Es krim menyebabkan tenggelam", "Ada faktor lain (cuaca panas) yang memengaruhi keduanya", "Tenggelam menyebabkan penjualan naik", "Datanya pasti salah"], k: 1, p: "Korelasi bukan sebab-akibat. Cuaca panas menaikkan keduanya (variabel pengganggu)." },

  { m: 19, t: "Dalam ŷ = 2 + 3x, prediksi untuk x = 4 adalah...", o: ["12", "14", "24", "9"], k: 1, p: "ŷ = 2 + 3×4 = 14." },
  { m: 19, t: "Pada ŷ = a + bx, nilai b menyatakan...", o: ["Nilai y ketika x = 0", "Perubahan rata-rata y untuk kenaikan 1 unit x", "Korelasi", "Rata-rata y"], k: 1, p: "b adalah kemiringan garis: perubahan rata-rata y per satu unit x." },
  { m: 19, t: "Memprediksi nilai jauh di luar rentang data yang dipakai membuat garis disebut...", o: ["Interpolasi", "Ekstrapolasi (berisiko)", "Standarisasi", "Normalisasi"], k: 1, p: "Ekstrapolasi menganggap pola tetap berlaku di luar data, padahal belum tentu." },

  { m: 20, t: "Rata-rata bergerak 3 periode untuk 10, 12, 11 pada periode ke-3 adalah...", o: ["11", "12", "10,5", "12,5"], k: 0, p: "(10 + 12 + 11) / 3 = 11." },
  { m: 20, t: "Makin banyak periode pada rata-rata bergerak, garisnya...", o: ["Makin kasar dan cepat bereaksi", "Makin halus tetapi lambat bereaksi", "Tidak berubah", "Menjadi garis tegak"], k: 1, p: "Rata-rata atas lebih banyak periode meredam fluktuasi tetapi telat menangkap perubahan." },
  { m: 20, t: "Garis tren y = 9,1 + 1,1t berarti data...", o: ["Turun 1,1 per periode", "Naik rata-rata 1,1 per periode", "Tetap pada 9,1", "Naik 9,1 per periode"], k: 1, p: "Kemiringan b = 1,1 positif, jadi naik rata-rata 1,1 per periode." }
];
SOAL.forEach((s, i) => { s.id = i + 1; });
