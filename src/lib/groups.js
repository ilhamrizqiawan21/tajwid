// Daftar bab dan warna jenis bunyi. Dipisah agar beranda tidak memuat seluruh data materi.
import {groups as groupNames} from '../data.js'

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
