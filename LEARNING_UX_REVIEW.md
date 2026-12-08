# Arich Study — UI, akses, dan pembelajaran

Audit dan perbaikan lokal 7 Desember 2026. Lingkup: pendaftaran siswa, beranda, katalog, pembaca materi, refleksi, rekomendasi latihan, serta sampel Bab Fungsi kelas 11. Ini bukan audit semua soal, sertifikasi WCAG, atau bukti peningkatan nilai siswa.

## Penilaian

Fondasi sudah berguna: akses tanpa akun daring, materi dan contoh bertahap, ukuran teks, pembacaan suara, latihan dengan pembahasan, bank kesalahan, serta pengulangan berjeda. Namun banyaknya fitur dan indikator aktivitas membuat tujuan belajar kurang terlihat. Membuka materi atau mendapat XP belum membuktikan penguasaan konsep.

| Temuan | Dampak pada siswa | Perubahan |
|---|---|---|
| Beranda langsung berisi banyak bab dan pilihan | Siswa pemula sulit menentukan langkah | Panduan pahami → coba → ulangi; semua bab tetap tersedia lewat bagian yang dapat dibuka |
| Panel kursus PM muncul saat view disembunyikan | Halaman memuat konteks yang tidak relevan | Aturan hidden pada view dipastikan menang terhadap gaya layout |
| Rekomendasi awal mengaku berdasarkan evaluasi | Siswa dapat menganggap dirinya lemah tanpa hasil tes | Rekomendasi awal menjelaskan belum ada hasil dan mengajak mencoba bab pertama |
| Checklist mencampur paham dan selesai membaca | Progres tampak seperti ukuran kemampuan | Label menjadi progres membaca, dengan arahan memeriksa pemahaman lewat latihan |
| Kartu bab berupa div yang hanya bisa diklik | Akses keyboard tidak setara dengan mouse | Kartu dapat difokuskan dan dibuka memakai Enter/Space |
| Pembaca padat, teks kecil dan banyak dekorasi | Beban membaca tinggi terutama di ponsel | Permukaan baca tenang, lebar terbatas, jarak baris lapang dan ukuran teks ponsel nyaman |
| Syarat komposisi terlalu umum pada materi/guide visual | Siswa bisa salah menentukan domain | Tegaskan x dalam domain g dan g(x) dalam domain f; bedakan domain terbatas dari seluruh domain g |

## Desain yang diterapkan

Palet indigo, biru, slate dan tema terang dipertahankan. Kaca bergradasi, garis tepi, cahaya lembut, header membulat dan navigasi mengikuti arah Portipitch. Materi panjang memakai permukaan lebih tenang. Efek gerak dikurangi sesuai preferensi perangkat. Aplikasi memiliki fallback permukaan padat untuk preferensi transparansi rendah.

Refleksi baru meminta siswa mengingat dan menjelaskan konsep beserta syarat penggunaannya sebelum latihan. Catatan ini tidak diberi nilai otomatis. Ukuran teks dan fasilitas pembaca suara lama tetap tersedia.

## Acuan pembelajaran dan akses

[IES / What Works Clearinghouse](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) mendukung penggunaan pengulangan berjeda, pergantian contoh terselesaikan dan latihan mandiri, penggabungan visual dengan penjelasan, kuis untuk mengingat kembali, serta pertanyaan yang meminta alasan. Perbaikan alur mengikuti prinsip tersebut; efektivitas Arich sendiri belum diukur.

[WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) dipakai sebagai acuan fokus keyboard, label, reflow, kontras dan target kontrol. Pemeriksaan browser tidak menggantikan audit akses menyeluruh, terutama pembaca layar pada rumus, grafik, simulasi canvas dan seluruh dialog.

[OpenStax, Composition of Functions](https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions) menjadi rujukan klarifikasi domain komposisi. Satu koreksi tidak berarti seluruh kurikulum dan bank soal sudah terverifikasi.

## Pekerjaan lanjutan sebelum klaim siap belajar luas

1. Petakan tujuan dan prasyarat per bab ke capaian pembelajaran yang benar, termasuk pemisahan matematika wajib dan tingkat lanjut. Kelas 11 tetap pilot.
2. Review soal, kunci, distraktor, tingkat kesulitan, dan penjelasan miskonsepsi secara bertahap dengan pengajar.
3. Uji pada 5–8 siswa: minta masuk, mencari bab, membaca satu konsep, mengerjakan latihan, dan menjelaskan kembali tanpa arahan. Catat keberhasilan tugas, kebingungan, serta waktu menemukan langkah berikutnya.
4. Ukur pemahaman awal, segera sesudah belajar, dan kembali beberapa hari kemudian memakai soal setara. Pisahkan kepuasan tampilan dari hasil belajar; jangan menyimpulkan sebab-akibat hanya dari skor sesudah memakai aplikasi.
5. Periksa ponsel kelas bawah dan koneksi lambat. Akses pertama masih bergantung CDN untuk ikon, font dan KaTeX; cache kunjungan berikutnya tidak menjamin offline pada semua perangkat.

Snapshot sebelum perubahan: `.workspace-backups/2026-12-07/arich-before-glass/`. Aset yang berubah disinkronkan ke salinan portal. Belum dipublikasikan ke hosting.

## Pemeriksaan hasil

Sintaks enam berkas JavaScript yang berubah lolos pemeriksaan Node. Delapan aset aplikasi identik dengan salinan portal. Browser diperiksa untuk masuk sebagai tamu, akses materi lewat panduan baru, membuka kartu dengan Enter, menyimpan dan memulihkan refleksi, tema terang/gelap, label progres membaca, koreksi domain komposisi, serta Lanjut Baca setelah reload. Pada viewport 390 px, lebar dokumen 386 px sehingga tidak melebar horizontal pada halaman yang diperiksa. Konflik penempatan widget Lanjut Baca ditemukan saat pemeriksaan dan diperbaiki; tombol kembali membuka bab dengan normal.


## Penyempurnaan 8 Desember 2026

Beranda diganti dengan hero dan ringkasan latihan, tiga jalur belajar yang dapat diklik, filter mata pelajaran serta kartu bab ilustratif. Catatan latihan memakai data kelas dan nama profil yang cocok; tidak ada angka penguasaan rekaan. Widget lama tetap tersedia pada bagian aktivitas yang dapat dibuka.

Kerangka kini memakai kaca tipis, tepi bercahaya, sidebar dan header mengambang serta latar SVG garis mengalir. Palet Arich dipertahankan. Referensi: [Apple Liquid Glass](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/), [Brilliant](https://brilliant.org/) untuk arah bantuan belajar dan langkah berikutnya, serta eksplorasi visual dashboard pembelajaran. Aset `assets/studio/arich-flow.svg` dibuat khusus untuk Arich; tidak mengambil ilustrasi milik platform tersebut.

Judul dan identitas utama menjadi **The Arich Study — Ruang Belajar**. Isi pelajaran yang tersedia tetap dijelaskan sesuai kenyataan. UTBK dipisahkan dari katalog sekolah: hanya kelas 12 menampilkan ruang persiapan dan akses PM. Ini pengaturan alur, bukan pengamanan berkas soal publik.

Pemeriksaan tambahan: kelas 11 tanpa UTBK di navigasi/katalog; kelas 12 membuka 26 materi PM; filter Fisika mengubah kartu bab; kontrol jawaban dapat dipilih dengan Enter dan status terpilih terbaca; tema terang/gelap diperiksa; desain beranda/latihan pada 390 px tidak melebar horizontal pada halaman yang diperiksa. Tujuh pemeriksaan keamanan terarah lolos; lihat [audit data](DATA_SECURITY_REVIEW.md).

Server preview sempat berhenti dan browser memuat versi offline. Preview dinyalakan kembali, URL aset yang berubah diberi versi, dan cache shell diperbarui. Perubahan lokal belum dipublikasikan ke hosting.
