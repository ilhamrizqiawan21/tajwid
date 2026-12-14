// Anotasi tajwid multi-hukum per kata untuk Bedah Ayat (Al-Fatihah, Al-Ikhlas, Al-Falaq).
// Indeks pertama [0] adalah hukum utama yang mewarnai penanda kata.
const r = (id, note) => ({id, note})

export const wordRules = {
  '1.1': [
    [r(1, 'Kasrah pada ba berbunyi bi pendek.')],
    [r(16, 'Kasrah pada huruf sebelumnya membuat lam lafaz Allah tipis.')],
    [r(13, 'Lam alif lam melebur ke ra bertasydid.'), r(17, 'Ra berfathah dibaca tebal.'), r(26, 'Fathah berdiri pada mim dibaca dua harakat.')],
    [r(31, 'Saat waqaf di akhir ayat, ya mad sebelum mim sukun dapat dipanjangkan 2, 4, atau 6 harakat.'), r(13, 'Lam alif lam melebur ke ra bertasydid.'), r(17, 'Ra berfathah dibaca tebal.')]
  ],
  '1.2': [
    [r(14, 'Lam dibaca jelas sebelum ح.')],
    [r(16, 'Kasrah sebelum lafaz Allah membuat lam tipis.')],
    [r(17, 'Ra berfathah dibaca tebal.')],
    [r(31, 'Jika berhenti, nun menjadi sukun sesudah ya mad (2, 4, atau 6 harakat).'), r(14, 'Lam sukun dibaca jelas sebelum ain.'), r(26, 'Alif setelah ain berfathah dibaca dua harakat.')]
  ],
  '1.3': [
    [r(13, 'Lam melebur ke ra bertasydid.'), r(17, 'Ra berfathah dibaca tebal.'), r(26, 'Fathah berdiri pada mim dibaca dua harakat.')],
    [r(31, 'Saat waqaf, mim menjadi sukun setelah ya mad (2, 4, atau 6 harakat).'), r(13, 'Lam melebur ke ra bertasydid.'), r(17, 'Ra berfathah dibaca tebal.')]
  ],
  '1.4': [
    [r(26, 'Alif memanjangkan bunyi ma dua harakat.')],
    [r(30, 'Wau sukun setelah fathah berbunyi aw. Jika berhenti di kata ini berlaku mad layyin.')],
    [r(31, 'Ketika waqaf, nun sukun mengikuti ya mad (2, 4, atau 6 harakat).'), r(13, 'Lam alif lam melebur ke dal bertasydid.')]
  ],
  '1.5': [
    [r(26, 'Alif setelah ya berfathah dibaca dua harakat.'), r(56, 'Hamzah qatha’ tetap terbaca i saat memulai maupun menyambung.')],
    [r(0, 'Ain sukun keluar dari tengah tenggorokan.')],
    [r(26, 'Tahan vokal a setelah ya dua harakat.'), r(56, 'Hamzah qatha’ tetap terdengar jelas setelah wau.')],
    [r(31, 'Bila berhenti, panjangkan ī sebelum nun sukun (2, 4, atau 6 harakat).')]
  ],
  '1.6': [
    [r(55, 'Hamzah dibaca i ketika mulai di sini, dan gugur bila disambung.'), r(26, 'Alif di akhir kata memanjangkan na dua harakat saat berhenti; gugur saat disambung ke kata berikutnya.')],
    [r(19, 'Shad diucapkan tebal meski berkasrah.'), r(13, 'Lam alif lam melebur ke shad bertasydid.'), r(26, 'Alif setelah ra berfathah dibaca dua harakat.')],
    [r(31, 'Waqaf membuat mim sukun setelah ya mad (2, 4, atau 6 harakat).'), r(14, 'Lam sukun dibaca jelas sebelum mim.')]
  ],
  '1.7': [
    [r(17, 'Ra berfathah dibaca tebal.'), r(19, 'Shad dan tha diucapkan tebal.'), r(26, 'Alif setelah ra berfathah dibaca dua harakat.')],
    [r(13, 'Lam alif lam melebur ke lam berikutnya.'), r(26, 'Ya sukun setelah kasrah dibaca dua harakat.')],
    [r(3, 'Nun sukun sebelum ain dibaca jelas.'), r(11, 'Mim sukun sebelum ta dibaca jelas.')],
    [r(11, 'Mim sukun sebelum ghain dibaca jelas.')],
    [r(30, 'Ya sukun setelah fathah dibaca lunak. Jika berhenti di sini berlaku mad layyin.'), r(18, 'Ra berkasrah dibaca tipis saat menyambung.')],
    [r(14, 'Lam dibaca jelas sebelum mim.'), r(19, 'Ghain dan dhad dibaca tebal.'), r(26, 'Wau sukun setelah dammah dibaca dua harakat.')],
    [r(11, 'Mim sukun sebelum wau dibaca jelas.')],
    [r(26, 'Bunyi lā dua harakat jika berhenti.'), r(57, 'Saat menyambung ke adh-dhāllīn, alif mad gugur agar dua sukun tidak bertemu.')],
    [r(38, 'Alif sebelum lam bertasydid dibaca enam harakat.'), r(13, 'Lam alif lam melebur ke dhad bertasydid.'), r(19, 'Dhad diucapkan tebal.'), r(31, 'Saat waqaf, ya mad sebelum nun sukun dibaca sebagai mad aridh lissukun.')]
  ],
  '112.1': [
    [r(15, 'Lam sukun tetap jelas sebelum ha.')],
    [r(0, 'Wau berharakat dibentuk dengan membulatkan bibir.')],
    [r(16, 'Fathah pada akhir huwa membuat lam lafaz Allah dibaca tebal.')],
    [r(21, 'Pantulkan dal saat waqaf.'), r(56, 'Hamzah qatha’ tetap terbaca a saat memulai maupun menyambung.'), r(58, 'Jika disambung ke ayat berikutnya, tanwin diberi kasrah (aḥadunillāh).')]
  ],
  '112.2': [
    [r(16, 'Ketika memulai ayat dari sini, lam lafaz Allah dibaca tebal.')],
    [r(21, 'Berhenti pada dal menghasilkan pantulan.'), r(13, 'Lam alif lam melebur ke shad bertasydid.'), r(19, 'Shad diucapkan tebal.')]
  ],
  '112.3': [
    [r(11, 'Mim sukun diucapkan jelas sebelum ya.')],
    [r(20, 'Jika menyambung, dal sukun memantul ringan.')],
    [r(11, 'Baca mim dengan jelas sebelum ya.')],
    [r(21, 'Saat berhenti, pantulkan dal dengan kuat.'), r(26, 'Wau memanjangkan vokal u dua harakat.')]
  ],
  '112.4': [
    [r(11, 'Bunyi mim jelas sebelum ya.')],
    [r(5, 'Nun sukun melebur ke lam tanpa dengung.')],
    [r(32, 'Jika disambung, ha kata ganti dibaca panjang dua harakat.')],
    [r(3, 'Tanwin bertemu hamzah, bunyi nun jelas.')],
    [r(21, 'Pantulkan dal saat berhenti.'), r(56, 'Hamzah qatha’ tetap terdengar jelas.')]
  ],
  '113.1': [
    [r(15, 'Lam sukun jelas sebelum hamzah.')],
    [r(56, 'Hamzah tetap terdengar saat disambung.'), r(26, 'Wau memanjangkan bunyi ‘ū dua harakat.')],
    [r(17, 'Ra berfathah dibaca tebal.')],
    [r(21, 'Berhenti pada qaf menghasilkan pantulan.'), r(14, 'Lam sukun dibaca jelas sebelum fa.')]
  ],
  '113.2': [
    [r(7, 'Nun sukun sebelum syin dibaca samar dengan dengung dua harakat.')],
    [r(18, 'Ra berkasrah dibaca tipis.')],
    [r(26, 'Alif memanjangkan ma dua harakat.')],
    [r(21, 'Qaf dipantulkan saat waqaf.'), r(19, 'Kha dan qaf termasuk huruf isti’la yang dibaca tebal.')]
  ],
  '113.3': [
    [r(7, 'Nun sukun bertemu syin pada kata berikutnya. Samarkan dengan dengung dua harakat.')],
    [r(18, 'Ra berkasrah dibaca tipis.')],
    [r(3, 'Tanwin bertemu hamzah pada kata sesudahnya. Baca dengan jelas.'), r(19, 'Ghain termasuk huruf isti’la yang dibaca tebal.'), r(26, 'Alif memanjangkan bunyi ghā dua harakat.')],
    [r(26, 'Alif setelah dzal dibaca dua harakat.'), r(56, 'Hamzah qatha’ tetap terbaca i.')],
    [r(21, 'Huruf terakhir dipantulkan ketika berhenti.')]
  ],
  '113.4': [
    [r(7, 'Nun sukun bertemu syin pada kata berikutnya. Samarkan dengan dengung dua harakat.')],
    [r(18, 'Ra berkasrah dibaca tipis.')],
    [r(12, 'Nun bertasydid dibaca dengung dua harakat.'), r(13, 'Lam alif lam melebur ke nun bertasydid.'), r(26, 'Fathah berdiri pada fa dan tsa dibaca dua harakat.')],
    [r(26, 'Alif/ya mad dibaca dua harakat jika berhenti.'), r(57, 'Ya mad gugur saat menyambung ke al-‘uqad agar dua sukun tidak bertemu.')],
    [r(21, 'Huruf terakhir dipantulkan ketika berhenti.'), r(14, 'Lam sukun dibaca jelas sebelum ain.')]
  ],
  '113.5': [
    [r(7, 'Nun sukun bertemu syin pada kata berikutnya. Samarkan dengan dengung dua harakat.')],
    [r(18, 'Ra berkasrah dibaca tipis.')],
    [r(3, 'Tanwin bertemu hamzah pada kata sesudahnya. Baca dengan jelas.'), r(26, 'Alif memanjangkan bunyi ḥā dua harakat.')],
    [r(26, 'Alif setelah dzal dibaca dua harakat.'), r(56, 'Hamzah qatha’ tetap terbaca i.')],
    [r(21, 'Huruf terakhir dipantulkan ketika berhenti.')]
  ]
}

export const primaryRuleId = (ref, i) => wordRules[ref][i][0].id
export const analysisMap = Object.fromEntries(
  Object.entries(wordRules).map(([ref, list]) => [ref, list.map(items => items[0].id)])
)
