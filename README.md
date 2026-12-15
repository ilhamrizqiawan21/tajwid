# Tajwid Interaktif

Prototipe lokal Astro 7 untuk belajar tajwid siswa MTs. Memerlukan JavaScript. Hanya preferensi tampilan (mode terang/gelap) dan status suara yang disimpan di localStorage browser; tanpa akun, basis data, penyimpanan riwayat/progres belajar, kuis tersimpan, atau pengiriman rekaman suara. Audio diputar dari berkas lokal.

## Menjalankan

Lingkungan uji memakai Node.js 26.14.0 dan npm 11.21.3. Di direktori sumber, gunakan npm ci untuk memasang ulang dependensi dari lockfile jika diperlukan. Perintah verifikasi dan pratinjau berikut dijalankan dari direktori proyek.

```sh
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Buka http://127.0.0.1:4321/ setelah proses siap. Jika port sedang dipakai pratinjau sesi ini, buka langsung alamat tersebut. Proses sesi ini dijalankan lewat unit pengguna sementara tajwid-interaktif.service dan tidak diatur untuk mulai saat boot. Hasil build statis berada di dist dan menggunakan jalur dari akar domain. Belum ada publikasi.

## Struktur situs

- `/` beranda: orbit huruf 3D dan peta 11 bab dengan latar langit statis.
- `/bab/<slug>/` satu halaman per bab (src/pages/bab/[slug].astro). Setiap materi punya panggung animasi GSAP dan pemutar penggalan tilawah. Modul khusus: peta makhraj dan harakat (bab 1), tanwin dan roda huruf nun (bab 2), roda mim (bab 3), roda alif lam (bab 4), penggaris ketukan mad, perbandingan berhenti dan sambung, kuis tebak hukum.
- `/bedah-ayat/` Al-Fatihah, Al-Ikhlas dan Al-Falaq kata demi kata dengan sorotan karaoke, multi-hukum per kata, pemutaran satu surah berurutan, kontrol kecepatan 0,75×, filter sorot hukum, dan toggle penanda warna. Ketuk kata untuk mendengar kata itu saja.
- `/nun-sukun/` diarahkan ke bab nun.

Kode bersama ada di src/lib: clip.js (potongan audio), lessons.js (jenis animasi dan data tampilan 59 materi; teks sebab dan cara tetap di src/data.js), scene.js (panggung animasi), player.js, modules.js, theme.css.

## Timestamp per kata

Audio hanya memutar penggalan yang dibahas memakai src/timing.json. Isi atau perbarui sekali dengan koneksi internet:

```sh
npm install
npm run timing   # tambahkan --ulang untuk mengambil semua ayat lagi
npm run halus    # wajib dijalankan lagi setelah timing (butuh python3, numpy, ffmpeg)
```

`npm run halus` mencari titik sepi di sekitar batas kata dan menghasilkan `src/timing-halus.json`. Pemutar mendekode rekaman lokal, mengambil sampel sesuai batas kata, lalu memutar klip WAV sementara dengan pelembutan 5 ms di kedua ujung. Cara ini menjaga batas saat layar tersendat dan mempertahankan koreksi nada bawaan browser pada 0,75×. Hanya satu ayat hasil dekode yang disimpan di memori. Ayat lengkap tetap memakai MP3 asli.

Penanda waktu adalah perkiraan. Pada bacaan sambung, dua kata bisa berbagi bunyi tanpa jeda. Periksa batas dengan menyimak penggalan dan membandingkannya dengan ayat lengkap sebelum publikasi.

Teks Quran Simple menulis يَا terpisah, teks Utsmani Quran.com menyatukannya. Pada empat ayat (2:61, 12:11, 36:52, 49:11) clip.js menggabungkan يَا ke kata sesudahnya agar indeks waktu tetap tepat.

## Isi dan batas

- src/data.js memuat 59 materi. src/verses.json dan src/pairs.json berisi pilihan ayat dan 84 pasangan antarkata. Kecocokan penggalan diperiksa persis terhadap teks sumber. Pencocokan pasangan berlaku pada latihan yang tersedia. Belum ada analisis otomatis teks bebas.
- src/lab.js memuat peta skematis 17 titik dan 28 huruf konsonan. Alif mad ada di pilihan Huruf mad. Peta tidak memperagakan gerak anatomis secara tiga dimensi. Latihan vokal memutar tiga harakat dasar. Tanda lain memakai tampilan dan petunjuk bunyi.
- Bedah Ayat menampilkan satu atau beberapa hukum per kata. Pada ponsel penjelasan muncul di bawah ayat terpilih. Ketukan mandiri tidak diselaraskan dengan rekaman. Perbandingan wasal dan waqaf berupa penjelasan perubahan bunyi.
- Tata letak dan sketsa dirangkum di projects/tajwid/theme.md. Laporan pemeriksaan ada di VERIFIKASI.md.

## Rujukan dan tinjauan sebelum rilis

Buku MTs Al-Qur’an Hadis VII Bab IV, VIII Bab 1 dan 4, IX Bab 1 dan 4. Pendamping [Quran Tazkia](https://quran.tazkia.ac.id/panduan-tajwid), [About Tajweed](https://www.abouttajweed.com/tajweed-rules), [Hidayat al-Qari](https://www.islamweb.net/ar/library/content/231/185/?idfrom=&idto=&start=).

[Teks Arab Quran Simple](https://api.alquran.cloud/v1/quran/quran-simple) diambil untuk ayat terpilih. Basmalah pembuka yang digabung dengan ayat pertama dipisahkan di luar Al-Fatihah. [Tilawah Misyari Rasyid Alafasy](https://everyayah.com/data/Alafasy_128kbps/) untuk 138 ayat. [Audio vokal dasar Quran Book Online](https://quranbookonline.com/arabic-harakat/) untuk 84 suku kata. Lisensi font berada di public/jakarta.txt dan public/arab.txt.

Untuk tinjauan lokal. Cocokkan teks dengan mushaf yang akan digunakan, simak ulang rekaman dan pilihan panjang mad, serta mintakan telaah guru untuk sifat, kaidah, pengecualian dan makhraj. Pastikan izin penyajian ulang teks dan rekaman sebelum publikasi. Belum ada verifikasi hak redistribusi, konfigurasi CI, audit rilis atau pemasangan server produksi.
