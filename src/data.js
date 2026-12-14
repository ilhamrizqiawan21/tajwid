export const groups = [
 'Makharijul huruf','Nun sukun dan tanwin','Mim sukun dan ghunnah','Lam dan ra','Qalqalah','Pertemuan dua huruf','Mad asli dan far’i','Mad lazim','Waqaf dan ibtida','Bacaan gharib','Awal dan sambung bacaan'
]
const rows = `
0|Makharijul Huruf|1.2|الْ[حَ]مْدُ|Huruf ha (ح) keluar dari tengah tenggorokan. Makhraj adalah tempat terbentuknya bunyi huruf.|Alirkan napas melalui tenggorokan tanpa mengubah ح menjadi ه. Pilih huruf untuk melihat posisi lainnya.
0|Harakat|1.1|[بِ]سْمِ|Garis di bawah ba menandakan kasrah.|Baca bi singkat. Ganti tanda baca di ruang latihan untuk membandingkan bunyi.
0|Sifat Huruf|1.6|ال[صِّ]رَاطَ|Shad bersifat isti’la dan ithbaq. Pangkal lidah terangkat dan ruang di atas lidah menyempit.|Baca tebal dengan desis. Bandingkan dengan sin yang tipis.
1|Izhar Halqi|96.2|مِ[نْ عَ]لَقٍ|Nun sukun atau tanwin bertemu salah satu huruf tenggorokan.|Ucapkan nun dengan jelas sebelum berpindah ke huruf berikutnya. Jangan menahan dengung.|ء ه ع ح غ خ
1|Idgham Bighunnah|99.7|فَمَ[نْ يَ]عْمَلْ|Nun sukun atau tanwin bertemu ya, nun, mim atau wau di awal kata berikutnya.|Leburkan bunyi nun ke huruf berikutnya dengan dengung dua harakat.|ي ن م و|2
1|Idgham Bilaghunnah|2.5|مِ[نْ رَ]بِّهِمْ|Nun sukun atau tanwin bertemu lam atau ra di awal kata berikutnya.|Langsung masuk ke lam atau ra yang ditasydidkan tanpa menahan dengung.|ل ر
1|Iqlab|2.27|مِ[نْ بَ]عْدِ|Nun sukun atau tanwin bertemu ba.|Ubah bunyi nun menjadi mim samar. Dengungkan dua harakat sebelum mengucapkan ba.|ب|2
1|Ikhfa Haqiqi|113.2|مِ[نْ شَ]رِّ مَا خَلَقَ|Nun sukun atau tanwin bertemu salah satu dari 15 huruf ikhfa. Pada ayat ini, nun sukun bertemu syin.|Samarkan bunyi nun sambil mendengung selama dua harakat. Siapkan lidah untuk mengucapkan syin.|ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك|2
1|Izhar Mutlak|2.85|الدُّ[نْيَ]ا|Nun sukun bertemu ya atau wau dalam satu kata khusus seperti الدُّنْيَا، بُنْيَان، صِنْوَان، قِنْوَان.|Bunyikan nun dengan jelas. Jangan meleburkannya ke ya atau wau.
2|Ikhfa Syafawi|105.4|تَرْمِيهِ[مْ بِ]حِجَارَةٍ|Mim sukun bertemu ba.|Samarkan mim dengan dengung dua harakat. Hindari menekan bibir terlalu kuat.|ب|2
2|Idgham Mimi|106.4|أَطْعَمَهُ[مْ مِ]نْ|Mim sukun bertemu mim berharakat.|Satukan kedua mim menjadi mim bertasydid dengan dengung dua harakat.|م|2
2|Izhar Syafawi|105.1|أَلَ[مْ تَ]رَ|Mim sukun bertemu huruf selain mim dan ba.|Tutup bibir untuk membunyikan mim dengan jelas. Jaga kejelasannya juga sebelum fa dan wau.
2|Ghunnah Musyaddadah|108.1|إِ[نَّ]ا أَعْطَيْنَاكَ|Nun atau mim memiliki tanda tasydid.|Tahan dengung di rongga hidung dua harakat. Ujung lidah menyentuh pangkal gigi atas untuk nun, kedua bibir menutup untuk mim.|نّ مّ|2
3|Alif Lam Syamsiyah|91.1|وَا[لشَّ]مْسِ|Lam pada ال bertemu huruf syamsiyah.|Leburkan lam ke huruf setelahnya. Bunyi syin menjadi rangkap.|ت ث د ذ ر ز س ش ص ض ط ظ ل ن
3|Alif Lam Qamariyah|91.2|وَا[لْقَ]مَرِ|Lam pada ال bertemu huruf qamariyah.|Ucapkan lam dengan jelas sebelum qaf.|ء ب ج ح خ ع غ ف ق ك م و ه ي
3|Lam Sukun|112.1|قُ[لْ هُ]وَ|Lam sukun di akhir kata kerja bertemu ha.|Baca lam dengan jelas. Pada قُلْ رَبِّ lam justru lebur ke ra. Periksa juga lam pada kata benda, partikel dan lam perintah.
3|Lam Lafaz Allah|1.1|بِسْ[مِ اللَّهِ]|Sebelum lafaz Allah terdapat kasrah.|Baca lam tipis. Sesudah fathah atau dammah, lam lafaz Allah dibaca tebal.
3|Ra Tafkhim|1.2|[رَ]بِّ الْعَالَمِينَ|Ra berharakat fathah. Ra berharakat dammah juga dibaca tebal.|Angkat pangkal lidah saat membunyikan ra. Hindari getaran berulang.
3|Ra Tarqiq|113.2|مِنْ شَ[رِّ] مَا|Ra berkasrah dibaca tipis saat disambung.|Untuk ra tipis, turunkan pangkal lidah dan hindari getaran berlebihan.
3|Tafkhim dan Tarqiq|1.6|ال[صِّ]رَاطَ|Shad termasuk tujuh huruf isti’la yang dibaca tebal, meskipun berkasrah.|Angkat pangkal lidah. Ketebalan alif mengikuti huruf sebelumnya.|خ ص ض غ ط ق ظ
4|Qalqalah Sugra|105.2|يَ[جْ]عَلْ|Jim termasuk huruf qalqalah dan bersukun asli di tengah bacaan.|Lepaskan penutupan makhraj sehingga terdengar pantulan ringan tanpa vokal tambahan.|ق ط ب ج د
4|Qalqalah Kubra|112.1|أَحَ[دٌ]|Saat berhenti, dal di akhir ayat menjadi sukun.|Pantulkan dal lebih jelas tanpa menambah vokal. Saat menyambung, dal tetap berharakat.|ق ط ب ج د
5|Mutamatsilain|2.60|اضْرِ[بْ بِ]عَصَاكَ|Dua huruf sama bertemu. Ba pertama sukun dan ba kedua berharakat.|Leburkan keduanya menjadi satu ba bertasydid tanpa pantulan tersendiri.
5|Mutajanisain|2.256|قَ[دْ تَ]بَيَّنَ|Dal dan ta memiliki makhraj sama dengan sifat berbeda.|Leburkan dal ke ta tanpa memantulkan dal. Peleburan ini berlaku pada pasangan tertentu.
5|Mutaqaribain|17.24|وَقُ[لْ رَ]بِّ|Lam sukun bertemu ra yang berdekatan makhrajnya.|Leburkan lam ke ra tanpa dengung. Kedekatan makhraj saja belum menentukan semua kasus.
5|Mutaba’idain|108.2|وَا[نْحَ]رْ|Nun dan ha berbeda serta berjauhan makhrajnya.|Ucapkan masing-masing dengan jelas. Di sini juga berlaku izhar halqi.
6|Mad Thabi’i|1.4|[مَا]لِكِ يَوْمِ الدِّينِ|Fathah diikuti alif, kasrah diikuti ya sukun, atau dammah diikuti wau sukun tanpa sebab tambahan.|Panjangkan vokal dua harakat dengan tempo rata.|ا و ي|2
6|Mad Wajib Muttashil|110.1|جَ[اءَ]|Huruf mad diikuti hamzah dalam satu kata.|Panjangkan empat atau lima harakat saat menyambung. Ikuti ukuran bacaan guru secara konsisten.||4,5
6|Mad Jaiz Munfashil|108.1|إِنَّ[ا أَ]عْطَيْنَاكَ|Huruf mad di akhir kata bertemu hamzah pada kata berikutnya.|Saat wasal, panjangkan empat atau lima harakat sesuai jalur latihan. Jika berhenti di kata pertama, kembali ke dua.||4,5
6|Mad Iwadh|110.2|أَفْوَا[جًا]|Saat waqaf, tanwin fathah di akhir kata diganti bunyi panjang. Ta marbuthah dikecualikan.|Hentikan bunyi nun dari tanwin dan baca vokal a sepanjang dua harakat.||2
6|Mad Layyin|106.4|خَ[وْفٍ]|Wau atau ya sukun didahului fathah, lalu huruf berikutnya disukunkan ketika berhenti.|Lunakkan bunyi aw atau ay. Ketika waqaf pilih dua, empat atau enam harakat.||2,4,6
6|Mad Aridh Lissukun|1.2|الْعَالَمِ[ينَ]|Sesudah huruf mad ada huruf yang menjadi sukun karena waqaf.|Ketika berhenti, pilih dua, empat atau enam harakat. Ketika disambung baca dua.||2,4,6
6|Mad Shilah Qashirah|100.6|لِرَبِّ[هِ] لَكَنُودٌ|Ha kata ganti tunggal berada di antara dua huruf berharakat dan setelahnya bukan hamzah.|Saat wasal, panjangkan bunyi hi dua harakat. Shilah gugur ketika waqaf.||2
6|Mad Shilah Thawilah|104.3|مَالَ[هُ أَ]خْلَدَهُ|Ha kata ganti berada di antara dua huruf berharakat dan diikuti hamzah qatha’.|Sambungkan bunyi hu sepanjang empat atau lima harakat.||4,5
6|Mad Badal|2.9|[آ]مَنُوا|Hamzah mendahului huruf mad dalam satu kata tanpa sebab mad yang lebih kuat.|Baca aa sepanjang dua harakat.||2
6|Mad Tamkin|2.61|النَّبِ[يِّي]نَ|Ya bertasydid dan berkasrah diikuti ya mad.|Tegaskan tasydid lalu panjangkan vokal i dua harakat saat wasal.||2
6|Mad Farqi|6.143|[آلذَّ]كَرَيْنِ|Hamzah pertanyaan masuk pada kata berawalan alif lam.|Pada cara ibdal, panjangkan enam harakat untuk membedakan bentuk pertanyaan.||6
7|Mad Lazim Kilmi Mukhaffaf|10.51|[آلْ]آنَ|Huruf mad diikuti sukun asli tanpa tasydid dalam satu kata.|Pada bacaan ibdal, tahan enam harakat lalu bunyikan lam dengan jelas.||6
7|Mad Lazim Kilmi Mutsaqqal|1.7|الضَّ[الِّ]ينَ|Alif mad bertemu lam bertasydid dalam satu kata.|Panjangkan a enam harakat sebelum menekan lam bertasydid.||6
7|Mad Lazim Harfi Mutsaqqal|2.1|ا[ل]م|Ejaan lam berakhir dengan mim sukun yang melebur ke awal ejaan mim.|Baca laam enam harakat lalu leburkan mim dengan dengung.||6
7|Mad Lazim Harfi Mukhaffaf|50.1|[ق]|Ejaan qaf di awal surah memiliki mad diikuti sukun asli tanpa peleburan.|Panjangkan qaaf enam harakat dan akhiri dengan fa sukun.||6
8|Waqaf dan Wasal|1.4|الدِّ[ينِ]|Saat berhenti, nun akhir tidak lagi berkasrah.|Bandingkan ad-dīn saat berhenti dengan ad-dīni saat menyambung. Perhatikan perubahan panjang vokal.
8|Tanda Waqaf|2.2|لَا رَيْبَ [ۛ فِيهِ ۛ] هُدًى|Dua kelompok titik menunjukkan waqaf mu’anaqah.|Boleh berhenti pada salah satu titik atau meneruskan keduanya. Jangan berhenti pada keduanya.
8|Ibtida|1.5|[إِيَّاكَ] نَعْبُدُ|Ibtida adalah memulai atau mengulang bacaan dengan memperhatikan makna.|Mulai dari iyyaka agar makna “hanya kepada-Mu kami menyembah” utuh. Jika kehabisan napas, ulang dari bagian yang menjaga makna.
8|Ta Marbuthah|101.7|رَاضِيَ[ةٍ]|Kata berakhir dengan ta marbuthah.|Saat waqaf, baca sebagai ha sukun. Saat wasal terdengar ta dan tanwinnya.
8|Rawm dan Isymam|112.2|الصَّمَ[دُ]|Huruf terakhir berharakat dammah asli.|Rawm menyisakan sebagian kecil suara harakat. Isymam memberi isyarat bibir membulat setelah sukun tanpa suara vokal. Latih bersama guru. Audio ayat memakai waqaf biasa.
9|Imalah|11.41|مَجْ[رَا]هَا|Pada lafaz khusus ini, fathah condong ke kasrah dan alif ke ya.|Dengarkan peralihan vokal setelah ra. Jangan menerapkannya pada seluruh alif.
9|Isymam|12.11|تَأْمَ[نَّ]ا|Dua nun pada asal kata melebur. Dammah nun pertama diisyaratkan melalui bibir.|Bulatkan bibir ketika meleburkan nun tanpa menambah vokal u. Minta guru memeriksa gerak bibir.
9|Tashil|41.44|[أَأَ]عْجَمِيٌّ|Ada dua hamzah berurutan pada lafaz khusus ini.|Lafalkan hamzah kedua di antara hamzah penuh dan alif. Tirukan dengan bimbingan guru.
9|Naql|49.11|بِئْسَ [الِاسْمُ]|Dalam istilah buku IX, kasrah berpindah ke lam pada sambungan khusus ini.|Sambungkan sebagai bi’salismu. Jangan sisipkan jeda setelah lam.
9|Mad dan Qashr|33.10|الظُّنُونَ[ا]|Alif terakhir pada lafaz khusus ini dibaca ketika berhenti dan gugur saat menyambung.|Saat waqaf baca azh-zhunūnā. Saat wasal akhiri dengan na pendek.
9|Saktah|75.27|مَ[نْ ۜ رَ]اقٍ|Jeda khusus memisahkan nun sukun dari ra sehingga tidak terjadi idgham.|Bunyikan nun dengan jelas, hentikan suara sebentar tanpa mengambil napas, lalu baca ra.
9|Izhar pada Pembuka Surah|36.1|ي[س]|Pada jalur asy-Syathibiyyah, nun akhir ejaan sin tidak lebur ke wau awal ayat berikutnya. Begitu pula nun di awal Al-Qalam.|Jika menyambung, ucapkan nun dengan jelas. Audio hanya memperdengarkan ayat pertama.
10|Isti’adzah dan Basmalah|1.1|[بِسْمِ اللَّهِ] الرَّحْمَٰنِ الرَّحِيمِ|Sebelum membaca, mohon perlindungan Allah. Basmalah dibaca di awal surah selain At-Taubah.|Ucapkan أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ lalu basmalah dan awal surah. Untuk latihan awal, pisahkan ketiganya dengan jeda.
10|Antarsurah|113.1|[قُلْ] أَعُوذُ|Ketika berpindah dari Al-Ikhlas ke Al-Falaq, basmalah memisahkan kedua surah.|Pisahkan ketiga bagian, sambung semuanya, atau berhenti setelah surah pertama lalu sambung basmalah ke surah kedua. Dari Al-Anfal ke At-Taubah, tanpa basmalah, pilih waqaf, saktah atau wasal.
10|Hamzah Wasal|1.6|[ا]هْدِنَا|Hamzah awal ihdina terdengar hanya ketika memulai dari kata ini.|Saat mulai, baca ihdinā. Saat disambung dari ayat sebelumnya, langsung menuju ha sukun setelah bunyi nu.
10|Hamzah Qatha’|112.1|اللَّهُ [أَ]حَدٌ|Hamzah pada ahad tetap berbunyi ketika memulai maupun menyambung.|Tegaskan awal bunyi a setelah lafaz Allah tanpa meleburnya.
10|Pertemuan Dua Sukun|17.110|قُ[لِ ا]دْعُوا|Lam pada qul asalnya sukun dan bertemu dal sukun setelah hamzah wasal gugur.|Saat menyambungkan qul dengan ud‘ū, hamzah wasal gugur. Lam diberi kasrah agar dua sukun tidak bertemu.
10|Nun Wiqayah|112.1|أَحَ[دٌ]|Jika ayat pertama disambung ke اللَّهُ الصَّمَدُ, tanwin bertemu hamzah wasal.|Baca aḥadunillāhu. Bunyi nun tanwin diberi kasrah. Jika berhenti, akhiri pada dal sukun.
`
export const lessons=rows.trim().split('\n').map(row=>{
 const [group,title,ref,phrase,cause,read,letters='',length='']=row.split('|')
 return {group:+group,title,ref,phrase,cause,read,letters,beats:length?length.split(',').map(Number):[]}
})
