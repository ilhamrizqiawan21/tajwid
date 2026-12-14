import pairs from '../pairs.json'

// Lima hukum nun sukun dan tanwin. Urutan mengikuti buku Al-Qur'an Hadis MTs.
export const rules = [
  {
    id: 'izhar', name: 'Izhar Halqi', short: 'Jelas', letters: 'ءهعحغخ', ghunnah: 0,
    ref: '96.2', phrase: 'مِ[نْ عَ]لَقٍ', next: 'ع',
    idea: 'Nun tetap terang',
    story: 'Enam huruf tenggorokan letaknya jauh dari ujung lidah, tempat nun diucapkan. Karena berjauhan, nun tidak sempat berbaur. Bunyinya tetap utuh dan jelas.',
    how: 'Ucapkan nun dengan jelas, lalu langsung pindah ke huruf tenggorokan. Jangan ditahan, jangan didengungkan.',
    steps: ['Nun diucapkan utuh', 'Ada batas yang jelas', 'Huruf tenggorokan menyusul']
  },
  {
    id: 'bighunnah', name: 'Idgham Bighunnah', short: 'Lebur + dengung', letters: 'ينمو', ghunnah: 2,
    ref: '99.7', phrase: 'فَمَ[نْ يَ]عْمَلْ', next: 'ي',
    idea: 'Nun menyatu, dengung tetap ada',
    story: 'Seperti dua tetes air yang bertemu lalu menjadi satu. Nun melebur ke huruf sesudahnya (ya, nun, mim, wau), tetapi dengungnya masih terdengar dari hidung.',
    how: 'Masukkan nun ke huruf berikutnya seolah huruf itu bertasydid, sambil mendengung dua harakat.',
    steps: ['Nun bergerak mendekat', 'Melebur jadi satu huruf bertasydid', 'Dengung dua harakat']
  },
  {
    id: 'bilaghunnah', name: 'Idgham Bilaghunnah', short: 'Lebur tanpa dengung', letters: 'لر', ghunnah: 0,
    ref: '2.5', phrase: 'مِ[نْ رَ]بِّهِمْ', next: 'ر',
    idea: 'Nun hilang seketika',
    story: 'Lam dan ra adalah tetangga terdekat nun di ujung lidah. Begitu bertemu, nun langsung lenyap ke dalamnya. Tidak ada dengung sama sekali.',
    how: 'Langsung ucapkan lam atau ra yang bertasydid. Jangan sisakan bunyi nun atau dengung.',
    steps: ['Nun bertemu ra', 'Lenyap seketika', 'Ra bertasydid, tanpa dengung']
  },
  {
    id: 'iqlab', name: 'Iqlab', short: 'Berubah jadi mim', letters: 'ب', ghunnah: 2,
    ref: '92.8', phrase: 'مَ[نْ بَ]خِلَ', next: 'ب',
    idea: 'Nun berganti rupa menjadi mim',
    story: 'Ba diucapkan dengan kedua bibir. Supaya mudah, nun berganti rupa menjadi mim yang juga keluar dari bibir. Di mushaf biasanya ada mim kecil sebagai tanda.',
    how: 'Ganti bunyi nun menjadi mim samar, bibir merapat ringan, dengungkan dua harakat, lalu ucapkan ba.',
    steps: ['Nun bertemu ba', 'Berubah menjadi mim', 'Dengung dua harakat, bibir merapat']
  },
  {
    id: 'ikhfa', name: 'Ikhfa Haqiqi', short: 'Samar + dengung', letters: 'تثجدذزسشصضطظفقك', ghunnah: 2,
    ref: '113.2', phrase: 'مِ[نْ شَ]رِّ', next: 'ش',
    idea: 'Nun bersembunyi di balik kabut',
    story: 'Lima belas huruf ini tidak terlalu jauh dan tidak terlalu dekat dengan nun. Jadi nun tidak jelas, tetapi juga tidak lebur. Ia samar, di antara keduanya, sambil berdengung.',
    how: 'Samarkan nun, jangan sampai ujung lidah menempel penuh. Dengungkan dua harakat sambil menyiapkan huruf berikutnya.',
    steps: ['Nun mulai memudar', 'Samar sambil berdengung', 'Huruf berikutnya muncul']
  }
]

export const letters = 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي'
export const ruleOf = c => rules.find(r => r.letters.includes(c))
export const names = Object.fromEntries([...letters].map((c, i) => [c,
  'Hamzah Ba Ta Tsa Jim Ha Kha Dal Dzal Ra Zai Sin Syin Shad Dhad Tha Zha Ain Ghain Fa Qaf Kaf Lam Mim Nun Ha Wau Ya'.split(' ')[i]]))

// Contoh dari pairs.json: mode 'ن' atau 'تنوين'
export const example = (mode, c) => pairs[mode + c]

export const allExamples = Object.entries(pairs)
  .filter(([k]) => k[0] === 'ن' || k.startsWith('تنوين'))
  .map(([k, v]) => ({mode: k[0] === 'ن' ? 'ن' : 'تنوين', letter: k.at(-1), ...v}))
