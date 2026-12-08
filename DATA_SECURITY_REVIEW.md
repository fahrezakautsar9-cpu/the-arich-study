# Audit penyimpanan Arich Study

Tanggal: 7 Desember 2026. Lingkup: kode aplikasi lokal, penyimpanan, backup/restore, rekap, ekspor dan integrasi data. Tidak menghapus atau membaca isi profil nyata pengguna. Pemeriksaan payload memakai data sintetis dan penyimpanan tiruan.

## Apakah database aman?

Arich saat ini menyimpan profil panggilan, nilai, progres dan catatan di `localStorage` browser. Tidak ada database akun di server atau sinkronisasi nilai aktif pada kode yang diperiksa. Ini sesuai untuk latihan pribadi dengan data minimum, tetapi belum menjadi sistem akun siswa yang memiliki autentikasi, pembatasan akses per pengguna, atau penilaian resmi.

Siapa pun yang bisa memakai profil browser/perangkat yang sama dapat melihat atau mengubah data itu. Nama panggilan adalah pemilih profil, bukan bukti identitas. PIN Guru dan PIN kunci jawaban berjalan di sisi klien; pengguna dapat melewatinya lewat kode browser. Kunci jawaban yang disertakan dalam aset publik tetap dapat dibaca. Skor, XP, rapor dan sertifikat lokal tidak tahan manipulasi.

Pada preview workspace, proyek berbagi origin `127.0.0.1:8767`. Folder URL tidak memisahkan `localStorage`; JavaScript proyek lain pada origin itu juga berpotensi mengakses data Arich. Untuk publikasi, gunakan origin khusus Arich. Jika nantinya perlu akun siswa sungguhan, diperlukan backend, autentikasi dan otorisasi server, pembatasan data per akun, serta pengelolaan backup dan retensi.

## Temuan dan perbaikan

| Temuan nyata | Risiko | Penanganan |
|---|---|---|
| Angka nilai/jumlah dari backup ditampilkan langsung dalam HTML riwayat | Backup yang dimodifikasi dapat menyisipkan markup | Validasi tipe nilai saat impor; pembacaan submission dijaga dan output angka di-escape |
| Catatan pribadi dimasukkan langsung ke dalam template textarea | Teks `</textarea>` bisa keluar dari textarea dan menyisipkan HTML | Output catatan diperbaiki dengan escaping; narasi rapor berbasis nama diperlakukan sama |
| Widget bacaan menginterpolasi judul/mata pelajaran/kelas dari storage | Data storage hasil impor dapat menjadi markup | Data widget di-escape dan membatasi angka progres |
| Restore menerima string apa pun selama prefiks cocok | Data rusak/tipe salah dapat merusak tampilan dan alur | Daftar kunci yang dikenal, validasi JSON/profil/nilai, batas jumlah/ukuran/kedalaman dan penolakan kunci prototype |
| Restore menulis satu per satu tanpa pemulihan ketika storage penuh | Sebagian data tertimpa, sisanya belum dipulihkan | Simpan nilai sebelumnya di memori dan kembalikan ketika penulisan gagal; localStorage tetap bukan transaksi database lintas tab |
| Backup lama melewatkan `arich_recall_` | Refleksi baru tidak ikut dicadangkan | Kunci refleksi kini dikenali bersama catatan dan progres |
| Ekspor CSV hanya memeriksa karakter pertama | Spasi/kontrol sebelum tanda formula bisa lolos | Formula guard memeriksa spasi dan karakter kontrol sebelum `=`, `+`, `-`, atau `@` |

Penghapusan data lokal sudah mencakup prefiks `the_arich_` dan `arich_`, termasuk catatan refleksi. Tema/ukuran teks dan status pemasangan sengaja dipertahankan. Tidak dilakukan penghapusan otomatis selama audit.

## Jaringan dan ekspor

Kode pengiriman error bank ke cloud saat ini mengembalikan `false`, URL webhook kosong, dan konfigurasi webhook lama dibersihkan pada startup. Tidak ditemukan `fetch` aplikasi aktif yang mengirim profil atau nilai ke database server. Service worker mengambil aset; font, ikon dan KaTeX masih berasal dari CDN. Skrip pihak ketiga memiliki hak eksekusi pada origin aplikasi, sehingga versi dan integritas aset perlu dikelola ketika hosting produksi.

Tombol WhatsApp membuka teks rekap berisi nama panggilan, kelas dan nilai melalui URL WhatsApp atas tindakan pengguna. Itu merupakan pengiriman data keluar aplikasi; jangan menganggap seluruh fitur sepenuhnya lokal. Tab dibuka dengan `noopener,noreferrer`. Backup JSON dan CSV mengandung data belajar yang dapat dibaca siapa pun yang memegang filenya; belum terenkripsi. Backup hasil impor tidak menjadikan skor terverifikasi.

## Pemeriksaan

Tujuh pemeriksaan terarah lulus menggunakan Node dan penyimpanan tiruan: backup yang didukung, penolakan skor berisi markup, penolakan kunci asing/webhook, penolakan kunci prototype, bentuk profil salah, pengembalian nilai lama setelah simulasi quota failure, dan pembacaan storage yang bukan array. Sintaks `app.js` lolos. Ini tidak mencakup penetrasi hosting, ekstensi browser, malware perangkat, atau audit seluruh dependensi CDN.

Untuk mengulang pemeriksaan, jalankan `node tools/check_arich_security.cjs` dari root workspace. Skrip mengeksekusi fungsi validasi/penyimpanan yang diambil dari kode aplikasi dengan storage sintetis; tidak menyentuh browser atau data siswa.

## Acuan

- [OWASP HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html): data storage tidak dipercaya sebagai input aman, localStorage tidak menyediakan otorisasi, dan XSS dapat membaca atau mengubah storage.
- [OWASP CSV Injection](https://owasp.org/www-community/attacks/CSV_Injection): data ekspor spreadsheet harus diperlakukan sebagai input yang dapat memicu formula.

Kesimpulan: lebih kuat terhadap backup rusak dan jalur injeksi yang ditemukan, tetapi batas model penyimpanan lokal tetap berlaku. Jangan memakai nama panggilan atau PIN klien sebagai jaminan kerahasiaan data siswa.
