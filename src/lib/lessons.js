// Data tampilan untuk 59 materi. Teks sebab/cara tetap dari src/data.js (sumber tunggal),
// berkas ini menambahkan jenis animasi, huruf panggung, catatan dan perbandingan.
import {groups as groupNames, lessons as base} from '../data.js'

export const groups = [
  {slug: 'huruf-dan-harakat', glyph: 'ح', hue: '#f4ecd8', intro: 'Sebelum hukum bacaan, kenali dulu dari mana tiap huruf keluar, tanda bacanya, dan sifat bunyinya.'},
  {slug: 'nun-sukun-dan-tanwin', glyph: 'نْ', hue: '#3cc4b4', intro: 'Nun mati dan tanwin berubah bunyi tergantung huruf yang datang sesudahnya. Ada lima cara membacanya.'},
  {slug: 'mim-sukun-dan-ghunnah', glyph: 'مْ', hue: '#a98cf2', intro: 'Mim mati dibaca dengan bibir. Hukumnya hanya tiga, dan dengung muncul pada mim serta nun bertasydid.'},
  {slug: 'lam-dan-ra', glyph: 'ر', hue: '#f0a35e', intro: 'Lam bisa lebur atau jelas, tipis atau tebal. Ra bisa tebal atau tipis. Semuanya ditentukan huruf dan harakat di sekitarnya.'},
  {slug: 'qalqalah', glyph: 'د', hue: '#f2c94c', intro: 'Lima huruf ini memantul ketika mati: ق ط ب ج د. Pantulannya kecil di tengah bacaan, lebih kuat saat berhenti.'},
  {slug: 'pertemuan-dua-huruf', glyph: 'بّ', hue: '#ef6f86', intro: 'Ketika dua huruf bertemu, kedekatan tempat keluarnya menentukan apakah keduanya dilebur atau dibaca jelas.'},
  {slug: 'mad-asli-dan-fari', glyph: 'آ', hue: '#e9bd55', intro: 'Mad berarti memanjangkan. Panjangnya dihitung dengan ketukan harakat: dua, empat, lima, atau enam.'},
  {slug: 'mad-lazim', glyph: 'الٓمٓ', hue: '#e9bd55', intro: 'Mad lazim selalu dibaca enam harakat, karena huruf mad bertemu sukun asli atau tasydid.'},
  {slug: 'waqaf-dan-ibtida', glyph: 'قلى', hue: '#c9b6ff', intro: 'Di mana berhenti dan dari mana memulai lagi ikut menjaga makna. Akhir kata juga berubah bunyi ketika berhenti.'},
  {slug: 'bacaan-gharib', glyph: 'ءَأَ', hue: '#7fb6f2', intro: 'Bacaan gharib adalah cara baca khusus pada lafaz tertentu. Jumlahnya sedikit, jadi hafalkan tempatnya.'},
  {slug: 'awal-dan-sambung-bacaan', glyph: 'ٱ', hue: '#9be3c8', intro: 'Cara memulai bacaan, memindah surah, dan menyambung kata: kapan hamzah terdengar dan kapan harakat ditambahkan.'}
].map((g, i) => ({...g, name: groupNames[i], index: i}))

// Warna per jenis peristiwa bunyi
export const kindColor = {
  clear: '#f4ecd8', merge: '#ef6f86', mergeG: '#3cc4b4', transform: '#a98cf2', hide: '#7fb6f2', hum: '#3cc4b4',
  weight: '#f0a35e', bounce: '#f2c94c', stretch: '#e9bd55', states: '#c9b6ff', signs: '#c9b6ff', round: '#a98cf2',
  tilt: '#7fb6f2', soft: '#7fb6f2', bridge: '#9be3c8', pause: '#ef6f86', sequence: '#9be3c8', makhraj: '#f4ecd8', harakat: '#e9bd55'
}

const stop = (glyphStop, readStop, noteStop, glyphGo, readGo, noteGo) => ({kind: 'states', states: [
  {label: 'Berhenti', glyph: glyphStop, read: readStop, note: noteStop},
  {label: 'Sambung', glyph: glyphGo, read: readGo, note: noteGo}]})

const meta = [
  /* 0 */ {kind: 'makhraj'},
  /* 1 */ {kind: 'harakat'},
  /* 2 */ {kind: 'weight', heavy: 'صِ', light: 'سِ', labels: ['Shad: tebal, berdesis', 'Sin: tipis, berdesis']},
  /* 3 */ {kind: 'clear', a: 'نْ', b: 'ع', idea: 'Nun tetap terang'},
  /* 4 */ {kind: 'mergeG', a: 'نْ', b: 'ي', idea: 'Nun menyatu, dengung tetap ada'},
  /* 5 */ {kind: 'merge', a: 'نْ', b: 'ر', idea: 'Nun hilang seketika'},
  /* 6 */ {kind: 'transform', a: 'نْ', b: 'ب', to: 'م', idea: 'Nun berganti rupa menjadi mim'},
  /* 7 */ {kind: 'hide', a: 'نْ', b: 'ش', idea: 'Nun bersembunyi di balik kabut'},
  /* 8 */ {kind: 'clear', a: 'نْ', b: 'ي', idea: 'Dalam satu kata, nun tetap jelas', note: 'Bandingkan dengan فَمَنْ يَعْمَلْ (Az-Zalzalah 7). Di sana nun dan ya berada pada dua kata sehingga berlaku idgham. Hanya ada empat kata: الدُّنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ.'},
  /* 9 */ {kind: 'hide', a: 'مْ', b: 'ب', idea: 'Mim samar di bibir'},
  /* 10 */ {kind: 'mergeG', a: 'مْ', b: 'م', idea: 'Dua mim jadi satu'},
  /* 11 */ {kind: 'clear', a: 'مْ', b: 'ت', idea: 'Mim tertutup rapat dan jelas'},
  /* 12 */ {kind: 'hum', a: 'نّ', idea: 'Dengung di rongga hidung'},
  /* 13 */ {kind: 'merge', a: 'لْ', b: 'ش', idea: 'Lam lebur, syin jadi rangkap'},
  /* 14 */ {kind: 'clear', a: 'لْ', b: 'ق', idea: 'Lam tetap terdengar'},
  /* 15 */ {kind: 'clear', a: 'لْ', b: 'ه', idea: 'Lam mati tetap jelas'},
  /* 16 */ {kind: 'weight', heavy: 'اللّٰهُ', light: 'لِلّٰهِ', labels: ['Sesudah fathah atau dammah: tebal', 'Sesudah kasrah: tipis']},
  /* 17 */ {kind: 'weight', heavy: 'رَ', light: 'رِ', focus: 'heavy', labels: ['Ra berfathah: tebal', 'Ra berkasrah: tipis'], note: 'Ra sukun setelah fathah atau dammah umumnya tebal. Periksa juga kasrah sementara dan huruf isti’la yang mengikutinya.'},
  /* 18 */ {kind: 'weight', heavy: 'رَ', light: 'رِّ', focus: 'light', labels: ['Ra berfathah: tebal', 'Ra berkasrah: tipis'], note: 'Ra sukun setelah kasrah asli umumnya tipis jika tidak diikuti huruf isti’la dalam kata yang sama. Saat waqaf setelah ya sukun seperti خَبِيرْ, ra juga tipis.'},
  /* 19 */ {kind: 'weight', heavy: 'صِّ', light: 'سِ', labels: ['Huruf isti’la: tetap tebal walau berkasrah', 'Huruf biasa: tipis']},
  /* 20 */ {kind: 'bounce', a: 'جْ', big: false, idea: 'Pantulan kecil di tengah bacaan'},
  /* 21 */ {kind: 'bounce', a: 'دْ', big: true, idea: 'Pantulan kuat saat berhenti'},
  /* 22 */ {kind: 'merge', a: 'بْ', b: 'ب', idea: 'Dua ba jadi satu'},
  /* 23 */ {kind: 'merge', a: 'دْ', b: 'ت', idea: 'Dal lebur ke ta'},
  /* 24 */ {kind: 'merge', a: 'لْ', b: 'ر', idea: 'Lam lebur ke ra'},
  /* 25 */ {kind: 'clear', a: 'نْ', b: 'ح', idea: 'Berjauhan, dibaca masing-masing'},
  /* 26 */ {kind: 'stretch', pre: 'مَ', post: 'الِكِ', idea: 'Panjang dua ketukan'},
  /* 27 */ {kind: 'stretch', pre: 'جَ', post: 'اءَ', idea: 'Mad bertemu hamzah dalam satu kata'},
  /* 28 */ {kind: 'stretch', pre: 'إِنَّ', post: 'ا أَعْطَيْنَاكَ', idea: 'Mad bertemu hamzah di kata berikutnya'},
  /* 29 */ {...stop('أَفْوَاجَا', 'afwājā', 'Tanwin hilang, vokal a dibaca dua harakat.', 'أَفْوَاجًا', 'afwājan', 'Tanwin kembali terdengar dan mengikuti hukum huruf sesudahnya.'), idea: 'Tanwin berganti alif saat berhenti', beats: [2]},
  /* 30 */ {...stop('خَوْفْ', 'khauf', 'Bunyi au boleh ditahan dua, empat, atau enam harakat.', 'خَوْفٍ', 'khaufin', 'Bunyikan tanwin sesuai huruf berikutnya tanpa pemanjangan.'), idea: 'Au dan ay yang lunak'},
  /* 31 */ {...stop('الْعَالَمِينْ', 'al-‘ālamīn', 'Nun sukun. Tahan ī dua, empat, atau enam harakat.', 'الْعَالَمِينَ', 'al-‘ālamīna', 'Nun berfathah. Tahan ī dua harakat.'), idea: 'Panjang karena berhenti'},
  /* 32 */ {kind: 'stretch', pre: 'رَبِّهِ', post: '', ribbon: true, idea: 'Ha kata ganti dipanjangkan'},
  /* 33 */ {kind: 'stretch', pre: 'مَالَهُ', post: '', ribbon: true, idea: 'Ha kata ganti bertemu hamzah'},
  /* 34 */ {kind: 'stretch', pre: 'آ', post: '', ribbon: true, idea: 'Hamzah sebelum huruf mad'},
  /* 35 */ {kind: 'stretch', pre: 'النَّبِيِّـ', post: 'ينَ', idea: 'Ya bertasydid diikuti ya mad'},
  /* 36 */ {kind: 'stretch', pre: 'آلذَّكَرَيْنِ', post: '', ribbon: true, idea: 'Membedakan kalimat tanya'},
  /* 37 */ {kind: 'stretch', pre: 'آلْآنَ', post: '', ribbon: true, idea: 'Mad bertemu sukun asli'},
  /* 38 */ {kind: 'stretch', pre: 'الضَّ', post: 'الِّينَ', idea: 'Mad bertemu tasydid'},
  /* 39 */ {kind: 'stretch', pre: 'الٓمٓ', post: '', ribbon: true, idea: 'Ejaan huruf yang dilebur'},
  /* 40 */ {kind: 'stretch', pre: 'قٓ', post: '', ribbon: true, idea: 'Ejaan huruf tanpa peleburan'},
  /* 41 */ {...stop('الدِّينْ', 'ad-dīn', 'Nun sukun. Tahan ī dua, empat, atau enam harakat.', 'الدِّينِ', 'ad-dīni', 'Nun berkasrah. Tahan ī dua harakat.'), idea: 'Akhir kata berubah saat berhenti'},
  /* 42 */ {kind: 'signs', idea: 'Rambu-rambu berhenti', signs: [['مـ', 'Harus berhenti untuk menjaga makna'], ['لا', 'Hindari berhenti'], ['ج', 'Boleh berhenti atau terus'], ['صلى', 'Lebih baik terus'], ['قلى', 'Lebih baik berhenti'], ['ۛ ۛ', 'Berhenti di salah satu, bukan keduanya']],
    note: 'Waqaf tam memutus bagian yang sudah lengkap. Waqaf kafi masih terkait makna. Waqaf hasan memberi makna yang baik tetapi susunan masih terkait. Hindari waqaf qabih yang merusak makna. Qatha’ berarti mengakhiri tilawah.'},
  /* 43 */ {kind: 'states', idea: 'Mulai dari tempat yang menjaga makna', states: [
    {label: 'Mulai dari إِيَّاكَ', glyph: 'إِيَّاكَ نَعْبُدُ', read: 'iyyāka na‘budu', note: 'Makna utuh: hanya kepada-Mu kami menyembah.'},
    {label: 'Mulai dari نَعْبُدُ', glyph: 'نَعْبُدُ', read: 'na‘budu', note: 'Makna terpotong. Ulangi dari iyyāka.'}]},
  /* 44 */ {...stop('رَاضِيَهْ', 'rāḍiyah', 'Ta marbuthah menjadi ha sukun.', 'رَاضِيَةٍ', 'rāḍiyatin', 'Ta marbuthah berbunyi ta dengan tanwin.'), idea: 'Ta bulat berubah jadi ha'},
  /* 45 */ {kind: 'round', a: 'دُ', idea: 'Isyarat harakat di akhir kata'},
  /* 46 */ {kind: 'tilt', a: 'رَا', idea: 'Vokal a condong ke e'},
  /* 47 */ {kind: 'round', a: 'نَّا', idea: 'Bibir membulat tanpa bunyi u'},
  /* 48 */ {kind: 'soft', a: 'أَ', b: 'أَ', idea: 'Hamzah kedua diperhalus'},
  /* 49 */ {kind: 'bridge', text: 'بِئْسَ الِاسْمُ', mark: 'ِ', latin: 'bi’salismu', idea: 'Harakat berpindah ke lam'},
  /* 50 */ {...stop('الظُّنُونَا', 'aẓ-ẓunūnā', 'Alif akhir dibaca dua harakat.', 'الظُّنُونَ', 'aẓ-ẓunūna', 'Alif akhir gugur dalam bacaan.'), idea: 'Alif dibaca hanya saat berhenti'},
  /* 51 */ {kind: 'pause', a: 'نْ', b: 'ر', idea: 'Berhenti sejenak tanpa napas', note: 'Empat tempat saktah dalam riwayat Hafsh: عِوَجًا (Al-Kahfi 1), مَرْقَدِنَا (Yasin 52), مَنْ رَاقٍ (Al-Qiyamah 27), بَلْ رَانَ (Al-Muthaffifin 14).',
    extra: [['18.1', 'لَهُ [عِوَجًا ۜ]'], ['36.52', 'مِنْ [مَرْقَدِنَا ۜ] ۗ هَٰذَا'], ['75.27', 'وَقِيلَ [مَنْ ۜ] رَاقٍ'], ['83.14', '[بَلْ ۜ] رَانَ']]},
  /* 52 */ {kind: 'clear', a: 'نْ', b: 'و', idea: 'Nun ejaan tetap jelas'},
  /* 53 */ {kind: 'sequence', idea: 'Tiga bagian sebelum membaca', parts: ['أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'الْحَمْدُ لِلَّهِ'],
    ways: [['Pisah semua', [1, 1]], ['Sambung semua', [0, 0]], ['Pisah lalu sambung', [1, 0]], ['Sambung lalu pisah', [0, 1]]]},
  /* 54 */ {kind: 'sequence', idea: 'Berpindah surah', parts: ['…كُفُوًا أَحَدٌ', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'قُلْ أَعُوذُ…'],
    ways: [['Pisah semua', [1, 1]], ['Sambung semua', [0, 0]], ['Berhenti, lalu sambung basmalah', [1, 0]]], banned: 'Jangan menyambung akhir surah dengan basmalah lalu berhenti.'},
  /* 55 */ {kind: 'states', idea: 'Hamzah yang muncul hanya saat memulai', states: [
    {label: 'Mulai dari kata ini', glyph: 'اهْدِنَا', read: 'ihdinā', note: 'Hamzah wasal dibaca i.'},
    {label: 'Sambung dari ayat sebelumnya', glyph: 'نَسْتَعِينُ اهْدِنَا', read: 'nasta‘īnuhdinā', note: 'Hamzah gugur, langsung ke ha sukun.'}],
    note: 'Saat memulai kata sandang ال baca a. Pada kata kerja, baca u bila huruf ketiganya berdammah asli. Selain itu umumnya baca i.'},
  /* 56 */ {kind: 'states', idea: 'Hamzah yang selalu terdengar', states: [
    {label: 'Mulai dari kata ini', glyph: 'أَحَدٌ', read: 'aḥad', note: 'Hamzah terdengar.'},
    {label: 'Sambung', glyph: 'اللَّهُ أَحَدٌ', read: 'allāhu aḥad', note: 'Hamzah tetap terdengar, tidak dilebur.'}]},
  /* 57 */ {kind: 'bridge', text: 'قُلِ ادْعُوا', mark: 'ِ', latin: 'qulid‘ū', idea: 'Kasrah penengah dua sukun'},
  /* 58 */ {kind: 'bridge', text: 'أَحَدٌ اللَّهُ', mark: 'ِ', latin: 'aḥadunillāh', idea: 'Nun tanwin diberi kasrah'}
]

export const lessons = base.map((l, i) => {
  const m = meta[i]
  const group = groups[l.group]
  const slug = l.title.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return {...l, ...m, index: i, slug, group: l.group, groupSlug: group.slug, color: kindColor[m.kind], beats: m.beats || l.beats}
})
export const lessonsOf = g => lessons.filter(l => l.group === g)
