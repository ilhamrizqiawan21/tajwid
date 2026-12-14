# Instruksi Agen: Tajwid Interaktif

<!-- BAKU:mulai (seragam di semua project; ubah di templates/AGENTS.md repo standar, lalu sinkronkan) -->
## Aturan baku

### Tanggung jawab dan keputusan

- Agen yang menerima tugas langsung dari pengguna memimpin hingga hasil akhir. Hormati pembagian peran yang ditetapkan pengguna dan aturan khusus repo. Kolaborasi dan peninjauan agen lain bersifat opsional kecuali diminta. Laporkan hanya peninjauan yang benar-benar terjadi.
- Dahulukan permintaan terbaru pengguna, lalu aturan khusus proyek, lalu panduan umum agen. Untuk implementasi, tetapkan tujuan dan cara membuktikannya, kerjakan, uji, tinjau, dan perbaiki. Jika hanya diminta analisis, rencana, atau ulasan, pertahankan batas itu.
- Putuskan detail teknis dan kreatif dalam lingkup tugas. Untuk pilihan berdampak besar, bandingkan alternatif berdasarkan manfaat bagi pengguna, risiko, biaya pemeliharaan, dan kemudahan membatalkan perubahan. Catat alasan singkat. Pertimbangkan fitur bawaan sebelum menambah dependensi. Periksa lisensi, keamanan, ukuran, kompatibilitas, dan perbarui lockfile bila perlu.
- Tanyakan keputusan produk yang belum jelas, perubahan cakupan data, kontrak publik yang memutus kompatibilitas, atau risiko penting. Minta izin eksplisit sebelum commit, push, publikasi, pengiriman data privat ke pihak luar, biaya baru, operasi destruktif, atau perubahan produksi. Hormati izin yang sudah diberikan. Lanjutkan pekerjaan independen yang aman.

### Cara kerja

- Sebelum mengubah kode, baca `~/Projects/standard-project/standards/requirements.md`, lalu bagian relevan dari `guides/README.md`, `standards/`, `templates/`, dan `projects/<nama-proyek>/`. Periksa instruksi lokal, status Git, alur yang terdampak, dan tes terkait. Jaga pekerjaan pengguna dan rahasia. Catat penyimpangan standar di repo proyek.
- Jalankan pemeriksaan independen secara paralel bila aman. Pisahkan pekerjaan yang berebut berkas, port, basis data, atau sumber daya. Catat hasil tiap proses. Setelah dua kegagalan dengan penyebab sama, periksa asumsi dan ganti pendekatan.
- Untuk bug, buktikan kegagalan lewat tes regresi sebelum memperbaiki akar masalah. Jika otomasi tidak layak, catat reproduksi, harapan, dan hasil aktual. Mulai dari tes terarah, perluas sesuai risiko, terutama untuk kode bersama, otorisasi, dan data. Ukur optimasi sebelum dan sesudah pada beban setara.

### Desain dan inovasi

- Mulai dari siapa penggunanya, apa yang ingin mereka capai, dan bagian yang paling sulit dipahami atau dilakukan. Ikuti identitas dan bahasa produk. Jika arah terbuka, pertimbangkan beberapa pendekatan lalu pilih satu konsep yang koheren. Uji bagian paling menentukan lebih awal dengan sketsa, prototipe, atau cuplikan pendek.
- Untuk panel administrasi, ikuti `admin-panel-standards/README.md` dan gunakan `admin-panel-ui` bila tersedia. Utamakan kecepatan kerja, ketelitian, dan pemulihan kesalahan. Pada produk campuran, terapkan aturan admin hanya di area administrasi.
- Untuk pembelajaran, perlihatkan proses dan sebab-akibat. Beri siswa kesempatan mengubah kondisi, membandingkan hasil, dan mengulang bagian sulit. Untuk situs publik dan karya kreatif, rancang komposisi, tipografi, ritme, dan interaksi sesuai pesan serta perangkat sasaran.
- Bila pengguna menyerahkan arah kreatif, pilih teknik dan buat aset orisinal yang diperlukan dalam lingkup tersebut. Gunakan ilustrasi, animasi, audio, atau 3D bila membantu tujuan. Jaga hak pakai, akurasi, pelafalan, dan sumber asli. Jangan mengarang identitas resmi, data, atau testimoni.
- Gunakan `antislop` dan `antislop-ui` yang tersedia sesuai aturan proyek untuk menilai kualitas. Setelah versi pertama berjalan, coba alur utama sebagai pengguna. Cari bagian yang membingungkan, generik, lambat, atau sulit digunakan. Perbaiki kekurangan yang bermakna dan periksa ulang sebelum menyerahkan.

### Bukti hasil

- Uji layar web yang berubah di browser nyata pada lebar 360 dan 1280 px, tema terang dan gelap bila didukung. Periksa keyboard, fokus, label, kontras teks minimal 4,5:1, luapan konten, serta keadaan memuat, kosong, gagal, ditolak, dan nonaktif yang relevan. Tinjau tangkapan layar di luar sumber aplikasi.
- Untuk multimedia, putar hasil pada ukuran sasaran. Periksa gerak, batas klip, sinkronisasi, jeda, dan putar ulang. Hormati preferensi pengurangan gerak dan hentikan pemrosesan yang tidak diperlukan. Bedakan uji teknis dari penilaian visual, pendengaran, atau telaah ahli.
- Tinjau perubahan akhir terhadap tujuan dan batas tugas. Laporkan hasil, lokasi, pemeriksaan aktual, asumsi penting, dan risiko tersisa. Sebutkan bagian yang belum diverifikasi beserta alasannya.
<!-- BAKU:selesai -->

## Proyek
Prototipe belajar statis Astro untuk siswa MTs. Jalankan npm ci, npm test dan npm run build. Buka npm run preview setelah build.

Baca README.md untuk batas penggunaan. Pertahankan teks di verses.json. Periksa ulang setiap kutipan, referensi audio, dan anotasi bersama guru sebelum publikasi.

## UI halaman belajar (menimpa acuan admin panel)
Halaman untuk siswa dan pengunjung **bukan** admin panel. Jangan memakai `admin-panel-standards` untuk halaman materi. Acuan arah: halaman `/bab/` dan kode di `src/lib/` (lessons.js untuk data tampilan, scene.js untuk animasi).
- Tiap hukum tajwid divisualkan sebagai peristiwa bunyi (animasi GSAP), bukan paragraf saja.
- Gaya abstrak-geometris Islami: lapis malam, emas iluminasi, satu warna per hukum. Tampilan 3D boleh selama ringan di ponsel.
- Audio tilawah hanya memutar penggalan yang dibahas (src/nun/clip.js + src/timing.json). Ayat penuh hanya lewat tombol "Ayat lengkap".
- Hormati prefers-reduced-motion. Animasi otomatis hanya satu kali saat bagian masuk layar.
- Animasi makhraj dan cara baca adalah penyederhanaan: tetap ditinjau guru sebelum publikasi.
