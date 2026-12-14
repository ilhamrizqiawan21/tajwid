import {lessons} from './data'
import pairs from './pairs.json'
import {icon} from './icons'
export const letters='ءبتثجحخدذرزسشصضطظعغفقكلمنهوي'
const names='hamzah ba ta tsa jim ḥa kha dal dzal ra zai sin syin shad dhad tha zha ain ghain fa qaf kaf lam mim nun ha wau ya'.split(' ')
const points=[
 ['اوي','Al-Jauf','Rongga mulut dan tenggorokan memberi ruang untuk aliran huruf mad.',119,87],
 ['ءه','Al-Halq','Pangkal tenggorokan, dekat pita suara.',161,154],
 ['عح','Al-Halq','Bagian tengah tenggorokan.',158,129],
 ['غخ','Al-Halq','Bagian tenggorokan yang paling dekat dengan mulut.',154,103],
 ['ق','Al-Lisan','Pangkal lidah mendekati langit-langit lunak.',143,76],
 ['ك','Al-Lisan','Sedikit lebih ke depan dari tempat keluarnya qaf.',130,71],
 ['جشي','Al-Lisan','Tengah lidah berhadapan dengan bagian tengah langit-langit.',104,66],
 ['ض','Al-Lisan','Tepi lidah bersentuhan dengan geraham atas.',94,68],
 ['ل','Al-Lisan','Tepi depan hingga ujung lidah menyentuh gusi atas.',79,72],
 ['ن','Al-Lisan','Ujung lidah menyentuh gusi seri atas. Dengung mengalir melalui hidung.',73,73],
 ['ر','Al-Lisan','Ujung lidah sedikit di belakang tempat nun. Hindari getaran berulang.',81,78],
 ['طدت','Al-Lisan','Ujung lidah menyentuh pangkal gigi seri atas.',69,76],
 ['صزس','Al-Lisan','Ujung lidah dekat gigi seri bawah dengan celah sempit.',65,96],
 ['ظذث','Al-Lisan','Ujung lidah bertemu tepi gigi seri atas.',58,83],
 ['ف','Asy-Syafatain','Bibir bawah bagian dalam bertemu ujung gigi seri atas.',53,88],
 ['بمو','Asy-Syafatain','Tutup kedua bibir untuk ba dan mim. Bulatkan tanpa menutup rapat untuk wau.',42,87],
 ['نّمّ','Al-Khaisyum','Rongga hidung menjadi jalur resonansi ghunnah, termasuk nun dan mim bertasydid.',93,43]
]
const marks=['َ','ِ','ُ','ً','ٍ','ٌ','ْ','َّ']
const labels=['Fathah','Kasrah','Dammah','Fathatain','Kasratain','Dammatain','Sukun','Tasydid + fathah']
const vowels=['a','i','u','an','in','un','','a']
const head=(i,t)=>`<h2>${icon(i)}${t}</h2>`
export function anatomy(c='ح',m=0,mode=0){
 const [chars,region,desc,x,y]=points[mode||points.findIndex((p,i)=>i>0&&p[0].includes(c))]
 const name=names[letters.indexOf(c)]
 const stem=['’','b','t','ts','j','ḥ','kh','d','dz','r','z','s','sy','sh','dh','th','zh','‘','gh','f','q','k','l','m','n','h','w','y'][letters.indexOf(c)]
 const symbol=c==='ء'?['أ','إ','أ','ء','ء','ء','ء','أ'][m]:c
 const sound=m===6?'a'+stem:m===7?'a'+stem+stem+'a':stem+vowels[m]
 const props=[['فحثهشخصسكت','Hams','napas mengalir','Jahr','napas tertahan'],['أجدقطبكتء','Syiddah','suara tertahan','Rakhawah','suara mengalir'],['خصضغطقظ','Isti’la','pangkal lidah naik','Istifal','pangkal lidah turun'],['صضطظ','Ithbaq','lidah merapat ke langit-langit','Infitah','ruang terbuka'],['فرمنلب','Idzlaq','ujung lidah atau bibir','Ishmat','di luar kelompok idzlaq']].map(([set,a,b,d,e],i)=>i===1&&'لن عمر'.includes(c)?'Tawassuth (suara mengalir sebagian)':set.includes(c)?a+' ('+b+')':d+' ('+e+')')
 const extra=['صسز','قطبجد','وي','لر','ر','ش','ض','من'].flatMap((s,i)=>s.includes(c)?['Shafir','Qalqalah saat sukun','Lin saat sukun setelah fathah','Inhiraf','Takrir','Tafasysyi','Istithalah','Ghunnah'][i]:[])
 return head('tune','Latihan huruf')+`<div class="tiles" dir="rtl">${[...letters].map(a=>`<button data-char="${a}" aria-pressed="${a===c}">${a}</button>`).join('')}</div>
 <div class="headlab"><svg viewBox="0 0 210 185" role="img" aria-label="Skema alat ucap dari samping">
 <g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" fill="none">
 <path d="M67 6Q52 32 31 51Q20 66 45 66L42 78Q29 85 48 87Q31 94 48 99L49 116Q45 136 86 133Q116 132 121 176 M185 176V72Q182 22 160 6"/>
 <path d="M43 59Q71 52 84 26Q140 16 157 56L167 74 173 156L149 156Q135 122 104 120L57 111 53 91 63 92 64 101Q68 90 92 87Q136 83 148 105L148 82Q143 62 108 60L70 69 64 84 55 83 55 72 45 71M47 87H58M68 60Q107 43 138 59"/>
 <path fill="currentColor" opacity=".16" d="M63 100Q75 83 107 83Q145 83 148 122L106 115Z"/></g>
 <circle cx="${x}" cy="${y}" r="13" fill="var(--gold)" opacity=".45"/><circle cx="${x}" cy="${y}" r="6" fill="var(--green)"/></svg>
 <div><h3>${region} · ${mode?chars:name}</h3><p>${desc}</p>
 <div class="flex"><button data-mode="0" aria-pressed="${!mode}">Huruf</button><button data-mode="1" aria-pressed="${mode===1}">Huruf mad</button><button data-mode="16" aria-pressed="${mode===16}">Dengung</button></div></div></div>
 <div class="flex"><strong class="arab" dir="rtl">${m===6||m===7?'أَ':''}${symbol}${marks[m]}${m===3?'ا':''}</strong>
 <select id="mark" aria-label="Harakat">${labels.map((t,i)=>`<option value="${i}" ${i===m?'selected':''}>${t}</option>`).join('')}</select>
 <b>Bunyi · ${sound}</b>${m<3?`<button id="vocal" data-sound="${c}${marks[m]}">${icon("wave")}Dengarkan</button><small role="status" id="vocalStatus"></small>`:""}</div>
 <h3>Sifat ${name} (${c})</h3><p>${props.concat(extra).join(' · ')}</p>`
}
export function pairing(first,c){
 if(!Object.hasOwn(pairs,first+c))return null
 const start=first==='م'?9:3
 let index=lessons.findIndex((l,i)=>i>=start&&i<=(start===9?10:7)&&l.letters.includes(c))
 if(index<0)index=11
 const data=lessons[index]
 return {...data,...pairs[first+c],cause:`${first==='تنوين'?'Tanwin':first==='م'?'Mim sukun':'Nun sukun'} bertemu ${names[letters.indexOf(c)]} (${c}) pada kata berikutnya. ${data.title} berlaku saat dibaca sambung.`,read:index===7?'Samarkan bunyi nun dengan dengung dua harakat. Siapkan mulut untuk huruf sesudahnya.':data.read,index}
}
export function lab(l,first,c){
 const pair=[3,4,5,6,7,9,10,11].includes(l.index)
 return `<section id="lab">${l.group===0?anatomy(l.index===1?'ب':l.index===2?'ص':'ح',l.index===1?1:0):pair?head('tune','Simulasi pertemuan huruf')+`<div class="flex"><label for="first">Bacaan awal</label><select id="first">${['ن','تنوين','م'].map((a,i)=>`<option value="${a}" ${a===first?'selected':''}>${['Nun sukun  نْ','Tanwin  ً ٍ ٌ','Mim sukun  مْ'][i]}</option>`).join('')}</select><span>bertemu</span><b class="arab">${c}</b></div>
 <div class="tiles" dir="rtl">${[...letters].map(a=>`<button data-pair="${a}" aria-pressed="${a===c}">${a}</button>`).join('')}</div>
 <p id="result" aria-live="polite">${l.title} · ${l.read}</p>`:l.letters?head('grid','Huruf '+l.title)+`<div class="arab" dir="rtl">${l.letters}</div>`:''}
 ${l.beats.length?head('clock','Latihan ketukan')+`<div class="flex"><select id="beats" aria-label="Panjang bacaan">${l.beats.map(n=>`<option value="${n}">${n} harakat</option>`).join('')}</select><button id="tick">${icon('play')}Mulai</button><div id="dots"></div></div><label>Tempo <input type="range" id="tempo" min="60" max="180" value="120"/> <output>120</output> ketukan/menit</label>`:''}
 </section>`
}
const stops={
 21:['أَحَدٌ','aḥad','Pantulkan dal yang menjadi sukun.','aḥadunillāhu','Tanwin disambungkan dengan kasrah sebelum lafaz Allah.'],
 29:['أَفْوَاجًا','afwājā','Vokal a terakhir dua harakat.','afwājan','Tanwin kembali terdengar dan mengikuti hukum huruf sesudahnya.'],
 30:['خَوْفٍ','khauf','Bunyi au boleh ditahan dua, empat atau enam harakat.','khaufin','Bunyikan tanwin sesuai huruf berikutnya tanpa pemanjangan karena waqaf.'],
 31:['الْعَالَمِينَ','al-‘ālamīn','Nun sukun. Tahan ī dua, empat atau enam harakat.','al-‘ālamīna','Nun berfathah. Tahan ī dua harakat.'],
 41:['الدِّينِ','ad-dīn','Nun sukun. Tahan ī dua, empat atau enam harakat.','ad-dīni','Nun berkasrah. Tahan ī dua harakat.'],
 44:['رَاضِيَةٍ','rāḍiyah','Ta marbuthah menjadi ha sukun.','rāḍiyatin','Ta marbuthah berbunyi ta dengan tanwin sebelum memperhitungkan huruf berikutnya.'],
 50:['الظُّنُونَا','aẓ-ẓunūnā','Alif akhir dibaca dua harakat.','aẓ-ẓunūna','Alif akhir gugur dalam bacaan.']
}
stops[58]=stops[21]
export function stopLab(id){
 const data=stops[id]
 if(!data)return ''
 return `<section><h2>${icon('join')}Bandingkan akhir kata</h2><div class="flex"><b class="arab">${data[0]}</b><button data-end="1">Berhenti</button><button data-end="3">Sambung</button></div><p id="ending" aria-live="polite"></p></section>`
}
export function bindStop(id){
 allEnd().forEach(b=>b.onclick=()=>{
 const i=+b.dataset.end
 allEnd().forEach(el=>el.setAttribute('aria-pressed',el===b))
 document.querySelector('#ending').textContent=stops[id][i]+' · '+stops[id][i+1]
 })
 function allEnd(){return [...document.querySelectorAll('[data-end]')]}
 allEnd()[0]?.click()
}
