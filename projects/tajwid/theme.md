# Tajwid Interaktif

Arah baru (Desember 2026): abstrak-geometris Islami. Mode gelap memakai latar lapis malam (`#10204a`), emas iluminasi (`#e9bd55`), teks perkamen (`#f4ecd8`). Mode terang memakai latar kertas lapis sejuk (`#f7f9fc`), tinta lapis dalam (`#10204a`), dan palet hukum ber-kontras tinggi (WCAG AA). Satu warna per peristiwa bunyi: jelas, lebur, lebur berdengung, berubah, samar, tebal, pantul, panjang.

Amiri untuk judul dan huruf besar, Noto Naskh untuk ayat, Plus Jakarta Sans untuk teks. Latar belakang langit dibuat statis tanpa animasi loop; gerak difokuskan pada satu momen pembuka per halaman, orbit huruf di beranda, serta panggung materi yang berjalan sekali saat masuk layar, selebihnya atas tindakan siswa. `prefers-reduced-motion` dihormati. Tiga dimensi hanya pada bintang girih dan orbit huruf di beranda.

## Mode terang

Motif iluminasi dua belas kelopak membingkai huruf pembuka bab. Orbit di beranda mengitari tepi motif agar huruf tidak bertumpuk dengan pola. Langit siang mempertahankan bintang statis dengan latar lebih pucat di belakang teks. Biru lapis menandai aksi utama. Emas menandai navigasi dan bagian yang harus diperhatikan dalam kuis. Warna tiap hukum tetap mengikuti jenis bunyi.

Pada layar hingga 560 px, 28 huruf roda dibagi ke dua lingkaran untuk menjaga jarak sentuh. Pilihan tema harus bertahan sepanjang perpindahan halaman, termasuk saat kembali dan maju lewat riwayat browser.

Untuk menjalankan uji perpindahan tema, buka pratinjau lokal di sesi Playwright terpisah, lalu jalankan `playwright-cli run-code --filename=scripts/cek-tema.js` dari root proyek.
