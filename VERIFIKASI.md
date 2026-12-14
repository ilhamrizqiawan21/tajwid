# Pemeriksaan versi animasi

14 Desember 2026. Diperiksa pada build lokal dengan Chrome tanpa layar (Playwright) di lingkungan kerja Claude, lebar 360 dan 1280 px. Belum diuji di perangkat fisik dan belum ditelaah guru.

- npm run build: 15 halaman (beranda, 11 bab, Bedah Ayat, klasik, pengalihan nun-sukun).
- npm test: 5 dari 6 lulus di lingkungan kerja. Tes berkas audio gagal hanya karena salinan kerja tidak memuat semua MP3; di folder proyek berkasnya lengkap.
- Tombol "Dengar penggalan" pada 59 materi diklik satu per satu. Semua memutar potongan, umumnya 1 sampai 5 detik, terpanjang 8,9 detik (Tanda Waqaf). Contoh: Izhar Mutlak mulai detik 46,6 di Al-Baqarah 85, Mad Tamkin detik 59,8 di Al-Baqarah 61.
- Roda huruf nun (termasuk tanwin), mim dan alif lam, kuis bab, peta makhraj, harakat, pilihan ketukan mad, tombol berhenti dan sambung, cara antarsurah, empat tempat saktah, Bedah Ayat 67 kata pada tiga surah: tanpa galat JavaScript.
- Tidak ada geser horizontal pada 360 px di beranda, Bedah Ayat dan semua halaman bab yang diperiksa.
- Timestamp: 134 dari 138 ayat cocok jumlah katanya; 4 ayat dengan يَا ditangani di clip.js.

Perlu telaah guru: animasi makhraj, tebal-tipis, iqlab, ikhfa, isymam, imalah dan tashil adalah penyederhanaan visual.
