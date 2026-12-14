# Instruksi Agen: Tajwid Interaktif

<!-- BAKU:mulai (seragam di semua project; ubah di templates/AGENTS.md repo standar, lalu sinkronkan) -->
## Aturan baku

- **Prioritas:** permintaan User di sesi ini > file ini > instruksi global agen (`~/.claude/CLAUDE.md`).
- **Peran:** Claude mengerjakan seluruh siklus (rancang, kode, tes, review). Codex dan Gemini hanya dipakai bila User mengaktifkannya di sesi; hasilnya direview Claude sebelum diserahkan. Keputusan teknis diputuskan agen dan dicatat singkat; tanya User hanya untuk keputusan produk/bisnis, perubahan scope data, dan aksi berisiko atau tak bisa dibatalkan (`git push`, hapus data, reset/migrasi DB produksi).
- **Eksekusi paralel (setara `Promise.all`):** langkah yang tidak saling bergantung (baca file, grep, cek status, tes, lint, build) dijalankan sekaligus: banyak tool call dalam satu giliran, atau di shell `cmd1 & cmd2 & wait` / `xargs -P`, dengan exit code tiap perintah dicatat. Tetap berurutan bila satu langkah bergantung pada yang lain (edit lalu tes) atau dua perintah menulis ke berkas/DB yang sama. Suite besar memakai runner paralel (`artisan test --parallel`, `pest --parallel`, `playwright --workers`).
- **Tidak berputar-putar:** jangan mengulang perintah tanpa hipotesis baru. Setelah 2 perbaikan gagal pada akar yang sama, ganti pendekatan: catat yang terbukti dan terbantah, kumpulkan bukti baru, baru coba lagi.
- **Efisien tanpa mengorbankan hasil:** baca kode sebelum mengubahnya, tes bertarget dulu, suite penuh untuk kode bersama/otorisasi/data. Kerjakan yang diminta; tanpa refactor di luar scope.
- **Standar proyek:** acuan `~/Projects/standard-project`. Ketentuan wajib ada di `standards/requirements.md`, penerapan per jenis aplikasi di `guides/README.md`, dan templat di `templates/`. Baca hanya berkas yang relevan dengan tugas. Aturan khusus repo ini menang atas standar; catat penyimpangannya di repo ini.
- **UI:** acuan `admin-panel-standards/README.md` di repo standar dan skill `antislop-ui`; arah desain khusus repo ada di bagian UI file ini. Verifikasi di browser nyata (Playwright, 360 dan 1280 px, terang dan gelap bila ada) dan lihat screenshot sebelum melapor selesai. Antarmuka berbahasa Indonesia.
- **Laporan jujur:** sebut hanya perintah dan hasil yang benar-benar dijalankan; yang tidak diverifikasi ditulis "belum diverifikasi".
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
