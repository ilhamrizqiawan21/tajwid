// Daftar bab dan warna jenis bunyi. Dipisah agar beranda tidak memuat seluruh data materi.
import {groups as groupNames} from '../data.js'

// Warna per jenis peristiwa bunyi (token didefinisikan di theme.css untuk mode gelap & terang)
export const kindColor = {
  clear: 'var(--k-clear)',
  merge: 'var(--k-merge)',
  mergeG: 'var(--k-mergeG)',
  transform: 'var(--k-transform)',
  hide: 'var(--k-hide)',
  hum: 'var(--k-hum)',
  weight: 'var(--k-weight)',
  bounce: 'var(--k-bounce)',
  stretch: 'var(--k-stretch)',
  states: 'var(--k-states)',
  signs: 'var(--k-signs)',
  round: 'var(--k-round)',
  tilt: 'var(--k-tilt)',
  soft: 'var(--k-soft)',
  bridge: 'var(--k-bridge)',
  pause: 'var(--k-pause)',
  sequence: 'var(--k-sequence)',
  makhraj: 'var(--k-makhraj)',
  harakat: 'var(--k-harakat)'
}

export const groups = [
  {slug: 'huruf-dan-harakat', glyph: 'ح', hue: kindColor.makhraj, intro: 'Sebelum hukum bacaan, kenali dulu dari mana tiap huruf keluar, tanda bacanya, dan sifat bunyinya.'},
  {slug: 'nun-sukun-dan-tanwin', glyph: 'نْ', hue: kindColor.mergeG, intro: 'Nun mati dan tanwin berubah bunyi tergantung huruf yang datang sesudahnya. Ada lima cara membacanya.'},
  {slug: 'mim-sukun-dan-ghunnah', glyph: 'مْ', hue: kindColor.transform, intro: 'Mim mati dibaca dengan bibir. Hukumnya hanya tiga, dan dengung muncul pada mim serta nun bertasydid.'},
  {slug: 'lam-dan-ra', glyph: 'ر', hue: kindColor.weight, intro: 'Lam bisa lebur atau jelas, tipis atau tebal. Ra bisa tebal atau tipis. Semuanya ditentukan huruf dan harakat di sekitarnya.'},
  {slug: 'qalqalah', glyph: 'د', hue: kindColor.bounce, intro: 'Lima huruf ini memantul ketika mati: ق ط ب ج د. Pantulannya kecil di tengah bacaan, lebih kuat saat berhenti.'},
  {slug: 'pertemuan-dua-huruf', glyph: 'بّ', hue: kindColor.merge, intro: 'Ketika dua huruf bertemu, kedekatan tempat keluarnya menentukan apakah keduanya dilebur atau dibaca jelas.'},
  {slug: 'mad-asli-dan-fari', glyph: 'آ', hue: kindColor.stretch, intro: 'Mad berarti memanjangkan. Panjangnya dihitung dengan ketukan harakat: dua, empat, lima, atau enam.'},
  {slug: 'mad-lazim', glyph: 'الٓمٓ', hue: kindColor.stretch, intro: 'Mad lazim selalu dibaca enam harakat, karena huruf mad bertemu sukun asli atau tasydid.'},
  {slug: 'waqaf-dan-ibtida', glyph: 'قلى', hue: kindColor.states, intro: 'Di mana berhenti dan dari mana memulai lagi ikut menjaga makna. Akhir kata juga berubah bunyi ketika berhenti.'},
  {slug: 'bacaan-gharib', glyph: 'ءَأَ', hue: kindColor.hide, intro: 'Bacaan gharib adalah cara baca khusus pada lafaz tertentu. Jumlahnya sedikit, jadi hafalkan tempatnya.'},
  {slug: 'awal-dan-sambung-bacaan', glyph: 'ٱ', hue: kindColor.bridge, intro: 'Cara memulai bacaan, memindah surah, dan menyambung kata: kapan hamzah terdengar dan kapan harakat ditambahkan.'}
].map((g, i) => ({...g, name: groupNames[i], index: i}))
