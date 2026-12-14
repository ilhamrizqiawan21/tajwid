import {groups,lessons} from './data'
import verses from './verses.json'
import {icon} from './icons'
import {pairing,lab,anatomy,stopLab,bindStop} from './lab'

const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const main=$('main')
const search=$('input[type=search]')
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{$('#info').title='Penyimpanan hanya tersedia selama sesi ini'}}
let vowel=new Audio()
let saved=read('tajwid.saved',[]),dark=read('tajwid.dark',false),current=7
let expanded=1,first,c,custom=null,stopAudio=()=>{},stopTick=()=>{}
const symbols=['grid','layers','wave','book','wave','join','clock','clock','pause','scan','learn']
const address=i=>'#materi-'+i
const button=(id,name,title)=>`<button id="${id}" title="${title}" aria-label="${title}">${icon(name)}</button>`
const link=i=>`<a class="lesson" href="${address(i)}" ${current===i&&learning()?'aria-current="page"':''}>${lessons[i].title}</a>`
const learning=()=>!['#ayat','#simpan'].includes(location.hash)
function theme(){
 document.documentElement.classList.toggle('dark',dark)
 $('#theme').innerHTML=icon(dark?'sun':'moon')
 $('#theme').title=dark?'Tema terang':'Tema gelap'
}
theme()
$('#theme').onclick=()=>{dark=!dark;put('tajwid.dark',dark);theme()}
all('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon))
$('#info').onclick=()=>$('dialog').showModal()
$('#menu').innerHTML=icon('menu')
function drawer(open){
 document.body.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#veil').hidden=!open
 main.inert=$('header').inert=open
 if(open)search.focus()
 else if($('#menu').offsetWidth)$('#menu').focus()
}
$('#menu').onclick=()=>drawer(true)
$('#veil').onclick=$('#close').onclick=()=>drawer(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open'))drawer(false)})
matchMedia('(max-width:800px)').onchange=()=>drawer(false)
function list(){
 const term=search.value.trim().toLowerCase()
 $('#list').innerHTML=groups.map((name,g)=>{
 const ids=lessons.flatMap((l,i)=>l.group===g&&(name+' '+l.title+' '+l.letters).toLowerCase().includes(term)?[i]:[])
 const open=!!term||expanded===g
 return !ids.length?'':`<div class="group"><button data-group="${g}" aria-expanded="${open}">${icon(symbols[g])}${name}${icon('down')}</button>${open?'<div>'+ids.map(link).join('')+'</div>':''}</div>`
 }).join('')||'<p>Materi tidak ditemukan.</p><button id="clear">Hapus pencarian</button>'
 if($('#clear'))$('#clear').onclick=()=>{search.value='';list();search.focus()}
 all('[data-group]').forEach(b=>b.onclick=()=>{
 const g=+b.dataset.group
 expanded=search.value||expanded===g?-1:g
 search.value='';list();$('[data-group="'+g+'"]').focus()
 })
}
search.oninput=list
function label(ref){return 'QS. '+verses[ref].name+' · Ayat '+ref.split('.')[1]}
const highlight=str=>str.replace('[','<mark>').replace(']','</mark>')
function stage(ref,phrase){
 return `<section class="stage"><div class="ref">${label(ref)}</div>
 <div class="verse" lang="ar" dir="rtl">${highlight(phrase)}</div>
 <div class="player">${button('play','play','Putar ayat')}<span id="time">0:00</span><input type="range" id="seek" min="0" step=".01" max="1" value="0" aria-label="Posisi audio"/><span id="duration">0:00</span><button id="speed" title="Kecepatan audio">1×</button>${button('repeat','repeat','Ulangi ayat')}</div>
 <div id="audioStatus" role="status"></div></section>`
}
function audio(ref){
 const a=new Audio('/audio/'+verses[ref].file)
 const play=$('#play'),seek=$('#seek'),status=$('#audioStatus')
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 stopAudio=()=>{vowel.pause();a.pause()}
 const position=()=>{seek.value=a.currentTime;seek.style.setProperty('--pos',100*a.currentTime/(a.duration||1)+'%');$('#time').textContent=clock(a.currentTime)}
 a.onloadedmetadata=()=>{if(!play.isConnected)return;seek.max=a.duration;$('#duration').textContent=clock(a.duration)}
 a.ontimeupdate=()=>{if(play.isConnected)position()}
 seek.oninput=()=>{if(a.duration){a.currentTime=+seek.value;position()}}
 a.onwaiting=()=>status.textContent='Memuat audio…'
 a.onplaying=()=>{status.textContent='';play.innerHTML=icon('pause');play.title='Jeda';play.setAttribute('aria-label','Jeda')}
 a.onpause=()=>{play.innerHTML=icon('play');play.title='Putar ayat';play.setAttribute('aria-label',play.title)}
 a.onerror=()=>status.textContent='Audio gagal dimuat. Tekan putar untuk mencoba lagi.'
 play.onclick=async()=>{
 if(!a.paused){a.pause();return}
 stopTick();vowel.pause()
 if(a.error)a.load()
 try{await a.play()}catch{a.onerror()}
 }
 $('#speed').onclick=e=>{a.playbackRate=({1:0.75,0.75:0.5,0.5:1.25,1.25:1})[a.playbackRate];e.currentTarget.textContent=a.playbackRate+'×'}
 $('#repeat').onclick=e=>{a.loop=!a.loop;e.currentTarget.setAttribute('aria-pressed',a.loop)}
}
let context
function rhythm(){
 if(!$('#beats'))return
 const beats=$('#beats'),dots=$('#dots'),tempo=$('#tempo'),tick=$('#tick')
 let timer
 const reset=()=>{clearInterval(timer);tick.disabled=false;dots.innerHTML='<i></i>'.repeat(+beats.value)}
 stopTick=reset
 reset()
 $('#beats').onchange=reset
 tempo.oninput=()=>{reset();$('output').textContent=tempo.value}
 tick.onclick=()=>{
 reset()
 if($('#play').title==='Jeda')$('#play').click()
 context??=new AudioContext()
 context.resume()
 let j=0
 tick.disabled=true
 function step(){
 if(j===dots.children.length){clearInterval(timer);tick.disabled=false;return}
 dots.children[j++].className='on'
 const o=context.createOscillator(),g=context.createGain()
 o.connect(g).connect(context.destination);g.gain.value=.09
 g.gain.exponentialRampToValueAtTime(.001,context.currentTime+.09)
 o.frequency.value=600;o.start();o.stop(context.currentTime+.1)
 }
 step();timer=setInterval(step,60000/+tempo.value)
 }
}
const details={
 8:'Bandingkan dengan فَمَنْ يَعْمَلْ (Az-Zalzalah 7). Di sana nun dan ya berada pada dua kata sehingga berlaku idgham.',
 17:'Ra sukun setelah fathah atau dammah umumnya tebal. Periksa juga kasrah sementara dan huruf isti’la yang mengikutinya.',
 18:'Ra sukun setelah kasrah asli umumnya tipis jika tidak diikuti huruf isti’la dalam kata yang sama. Saat waqaf setelah ya sukun seperti خَبِيرْ, ra juga tipis.',
 41:'Waqaf tam memutus bagian yang sudah lengkap. Waqaf kafi masih terkait makna. Waqaf hasan memberi makna yang baik tetapi susunan masih terkait. Hindari waqaf qabih yang merusak makna. Qatha’ berarti mengakhiri tilawah.',
 42:'م berhenti untuk menjaga makna · لا hindari berhenti · ج boleh berhenti atau terus · صلى lebih baik terus · قلى lebih baik berhenti · ۛ ۛ pilih salah satu bila berhenti.',
 51:'Empat tempat latihan saktah saat menyambung bacaan',
 55:'Saat memulai kata sandang ال baca a. Pada kata kerja, baca u bila huruf ketiganya berdammah asli. Selain itu umumnya baca i.'
}
function lesson(){
 const l=custom||{...lessons[current],index:current}
 if(!custom){first=l.group===2?'م':'ن';c=({3:'ع',4:'ي',5:'ر',6:'ب',7:'ش',9:'ب',10:'م',11:'ت'})[current]}
 const {title,group,ref,phrase,cause,read}=l
 const full=verses[ref].text
 const raw=phrase.replace(/[\[\]]/g,'')
 main.innerHTML=`<div class="crumb">${icon('home')}${icon('right')}${groups[group]}${icon('right')}<span>${title}</span></div>
 <div class="title"><h1>${title}</h1><div class="actions">${button('bookmark','save','Simpan materi')}<span></span>${button('prev','left','Materi sebelumnya')}${button('next','right','Materi berikutnya')}</div></div>
 ${stage(ref,phrase)}
 <section class="explain"><div><h2>${icon('bulb')}Sebab bacaan</h2><p>${cause}</p></div><div><h2>${icon('wave')}Cara membaca</h2><p>${read}</p></div></section>
 ${stopLab(current)}${lab(l,first,c)}
 ${details[current]?'<section><h2>Catatan bacaan</h2><p>'+details[current]+'</p>'+(current===51?['18.1','36.52','75.27','83.14'].map(r=>`<button data-sakt="${r}">${label(r)}</button>`).join(''):'')+'</section>':''}
 <section class="full"><h2>${icon('book')}Ayat lengkap</h2><p>${label(ref)}</p><div lang="ar" class="arab" dir="rtl">${highlight(full.replace(raw,phrase))}</div><small>Tilawah Misyari Rasyid Alafasy</small></section>`
 $('#prev').disabled=current===0;$('#next').disabled=current===lessons.length-1
 $('#prev').onclick=()=>location.hash=address(current-1)
 $('#next').onclick=()=>location.hash=address(current+1)
 const save=$('#bookmark')
 function savedState(){
 save.setAttribute('aria-pressed',saved.includes(current))
 save.title=saved.includes(current)?'Hapus dari tersimpan':'Simpan materi'
 save.setAttribute('aria-label',save.title)
 }
 savedState()
 save.onclick=()=>{saved=saved.includes(current)?saved.filter(i=>i!==current):[...saved,current];put('tajwid.saved',saved);savedState()}
 audio(ref);rhythm();bindStop(current)
 let character=['ح','ب','ص'][current],mark=current===1?1:0,mode=0
 if($('#result')){
 $('#result').insertAdjacentHTML('beforebegin',`<div class="flex sampleLine"><span lang="ar" dir="rtl" class="arab">${highlight(phrase)}</span><button id="hear">${icon('wave')}${label(ref)}</button></div>`)
 $('#hear').onclick=()=>{$('.stage').scrollIntoView({block:'center'});if($('#play').title!=='Jeda')$('#play').click()}
 }
 function redraw(){
 $('#lab').innerHTML=anatomy(character,mark,mode)
 bindLetters()
 }
 function bindLetters(){
 vowel.pause()
 if($('#vocal'))$('#vocal').onclick=playVowel
 all('[data-char]').forEach(b=>b.onclick=()=>{character=b.dataset.char;mode=0;redraw();$('[data-char="'+character+'"]').focus()})
 all('[data-mode]').forEach(b=>b.onclick=()=>{mode=+b.dataset.mode;redraw();$('[data-mode="'+mode+'"]').focus()})
 if($('#mark')){$('#mark').value=mark;$('#mark').onchange=e=>{mark=+e.target.value;redraw();$('#mark').focus()}}
 }
 bindLetters()
 function change(target){
 const y=$('#lab').getBoundingClientRect().top
 stopAudio();stopTick();custom=pairing(first,c);current=custom.index;expanded=custom.group
 history.replaceState(null,'',address(current)+'/'+encodeURIComponent(first+c))
 lesson();list()
 $(target).focus({preventScroll:true});window.scrollBy(0,$('#lab').getBoundingClientRect().top-y)
 }
 if($('#first'))$('#first').onchange=e=>{first=e.target.value;change('#first')}
 all('[data-pair]').forEach(b=>b.onclick=()=>{c=b.dataset.pair;change('[data-pair="'+c+'"]')})
 all('[data-sakt]').forEach(b=>b.onclick=()=>{
 const r=b.dataset.sakt
 stopAudio();$('.stage').outerHTML=stage(r,({'18.1':'لَهُ [عِوَجًا ۜ]','36.52':'مِنْ [مَرْقَدِنَا ۜ] ۗ هَٰذَا','75.27':'وَقِيلَ [مَنْ ۜ] رَاقٍ','83.14':'[بَلْ ۜ] رَانَ'})[r]);audio(r)
 $('.full p').textContent=label(r);$('.full .arab').textContent=verses[r].text
 $('.explain p').textContent=({'18.1':'Saat melanjutkan ke ayat kedua, ada saktah sesudah ‘iwajā. Rekaman ini berakhir pada ayat pertama.','36.52':'Saktah sesudah marqadinā memisahkan dua bagian ucapan.','75.27':'Saktah mencegah nun sukun melebur ke ra.','83.14':'Saktah mencegah lam melebur ke ra.'})[r];$('.explain div+div p').textContent='Hentikan suara sejenak tanpa mengambil napas pada tanda saktah sebelum melanjutkan.';$('.stage').scrollIntoView({block:'center'})
 })
}
const analysisMap={
 '1.1':[1,16,13,13],'1.2':[14,16,17,31],'1.3':[13,31],'1.4':[26,30,31],'1.5':[26,0,26,31],'1.6':[55,19,31],'1.7':[17,13,3,11,30,14,11,26,38],
 '112.1':[15,0,16,21],'112.2':[16,21],'112.3':[11,20,11,21],'112.4':[11,5,32,3,21],
 '113.1':[15,56,17,21],'113.2':[7,18,26,21],'113.3':[7,18,3,26,21],'113.4':[7,18,12,26,21],'113.5':[7,18,3,26,21]
}
const explanations={
 '1.1':['Kasrah pada ba berbunyi bi pendek.','Kasrah pada mim membuat lam lafaz Allah tipis.','Lam melebur ke ra yang bertasydid.','Lam melebur ke ra. Saat waqaf, bunyi ī sebelum mim bisa dipanjangkan.'],
 '1.2':['Lam dibaca jelas sebelum ح.','Kasrah sebelum lafaz Allah membuat lam tipis.','Ra berfathah dibaca tebal.','Jika berhenti, nun menjadi sukun sesudah ya mad.'],
 '1.3':['Lam melebur ke ra.','Saat waqaf, mim menjadi sukun setelah ya mad.'],
 '1.4':['Alif memanjangkan bunyi ma dua harakat.','Wau sukun setelah fathah berbunyi aw. Jika berhenti di kata ini berlaku mad layyin.','Ketika waqaf, nun sukun mengikuti ya mad.'],
 '1.5':['Alif setelah ya berfathah dibaca dua harakat.','Ain sukun keluar dari tengah tenggorokan.','Tahan vokal a setelah ya dua harakat.','Bila berhenti, panjangkan ī sebelum nun sukun.'],
 '1.6':['Hamzah dibaca i ketika mulai di sini.','Shad diucapkan tebal meski kasrah.','Waqaf membuat mim sukun setelah ya mad.'],
 '1.7':['Ra berfathah dibaca tebal.','Lam pertama melebur ke lam berikutnya.','Nun sukun sebelum ain dibaca jelas.','Mim sukun sebelum ghain dibaca jelas.','Ya sukun setelah fathah dibaca lunak. Jika berhenti di sini berlaku mad layyin.','Lam dibaca jelas sebelum mim.','Mim sukun sebelum wau dibaca jelas.','Bunyi lā dua harakat jika berhenti. Saat menyambung ke adh-dhāllīn, alif gugur dalam bacaan.','Alif sebelum lam bertasydid dibaca enam harakat.'],
 '112.1':['Lam sukun tetap jelas sebelum ha.','Wau berharakat dibentuk dengan membulatkan bibir.','Fathah pada akhir huwa membuat lam lafaz Allah dibaca tebal.','Pantulkan dal saat waqaf.'],
 '112.2':['Ketika memulai ayat dari sini, lam lafaz Allah dibaca tebal.','Berhenti pada dal menghasilkan pantulan.'],
 '112.3':['Mim sukun diucapkan jelas sebelum ya.','Jika menyambung, dal sukun memantul ringan.','Baca mim dengan jelas sebelum ya.','Bila disambung, wau memanjangkan vokal u dua harakat. Saat berhenti pantulkan dal.'],
 '112.4':['Bunyi mim jelas sebelum ya.','Nun sukun melebur ke lam tanpa dengung.','Jika disambung, ha kata ganti dibaca panjang dua harakat.','Tanwin bertemu hamzah, bunyi nun jelas.','Pantulkan dal saat berhenti.'],
 '113.1':['Lam sukun jelas sebelum hamzah.','Hamzah tetap terdengar saat disambung.','Ra berfathah dibaca tebal.','Berhenti pada qaf menghasilkan pantulan.']
}
function dissect(ref='113.2'){
 stopAudio()
 const words=verses[ref].text.split(' ')
 const ids=analysisMap[ref]
 main.innerHTML=`<div class="title"><h1>Bedah Ayat</h1></div><div class="flex"><select id="surah" aria-label="Surah">${['1','112','113'].map(s=>`<option value="${s}" ${ref.startsWith(s+'.')?'selected':''}>${verses[s+'.1'].name}</option>`).join('')}</select><select id="verse" aria-label="Ayat">${Object.keys(analysisMap).filter(r=>r.split('.')[0]===ref.split('.')[0]).map(r=>`<option value="${r}" ${ref===r?'selected':''}>Ayat ${r.split('.')[1]}</option>`).join('')}</select></div>
 <p>Pilih kata untuk melihat salah satu hukum bacaannya.</p>${stage(ref,words.map((w,i)=>`<button data-word="${i}">${w}</button>`).join(' '))}
 <section id="finding"></section>`
 $('#surah').onchange=e=>dissect(e.target.value+'.1')
 $('#verse').onchange=e=>dissect(e.target.value)
 audio(ref)
 all('[data-word]').forEach((b,i)=>b.onclick=()=>{
 all('[data-word]').forEach(w=>w.setAttribute('aria-pressed',w===b))
 const id=ids[i],l=lessons[id]
 const notes=ref==='113.2'?['Nun sukun sebelum syin dibaca samar dengan dengung dua harakat.','Ra berkasrah dibaca tipis.','Alif memanjangkan ma dua harakat.','Qaf dipantulkan saat waqaf.']:explanations[ref]||['Nun sukun bertemu syin pada kata berikutnya. Samarkan dengan dengung dua harakat.','Ra berkasrah dibaca tipis.',ref==='113.2'?'Alif memanjangkan ma dua harakat.':ref==='113.4'?'Nun bertasydid dibaca dengung dua harakat.':'Tanwin bertemu hamzah pada kata sesudahnya. Baca dengan jelas.',ref==='113.4'?'Ya mad gugur saat menyambung ke al-‘uqad agar dua sukun tidak bertemu.':'Alif setelah dzal dibaca dua harakat.','Huruf terakhir dipantulkan ketika berhenti.']
 $('#finding').innerHTML=`<h2>${l.title}</h2><p>${notes[i]}</p><a href="${address(id)}">Pelajari ${l.title} ${icon('right')}</a>`
 })
 $('[data-word]').click()
}
function route(){
 stopAudio();stopTick();custom=null
 if(document.body.classList.contains('open'))drawer(false)
 const hash=location.hash
 const [id,combo]=hash.slice(8).split('/')
 if(hash.startsWith('#materi-')&&lessons[+id]){
 current=+id
 if(combo){
 try{
 const key=decodeURIComponent(combo)
 const selected=pairing(key.slice(0,-1),key.at(-1))
 if(selected?.index===current){
 first=key.slice(0,-1);c=key.at(-1);custom=selected
 }
 }catch{custom=null}
 }
 }
 expanded=lessons[current].group
 search.value='';list()
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash===(learning()?'#belajar':hash)))
 if(hash==='#ayat')dissect()
 else if(hash==='#simpan')main.innerHTML='<h1>Tersimpan</h1><section>'+(saved.length?saved.map(link).join(''):'<p>Belum ada materi tersimpan. Tekan ikon penanda di samping judul materi untuk menyimpannya.</p><a href="#belajar">Buka materi</a>')+'</section>'
 else lesson()
 window.scrollTo(0,0)
 main.focus({preventScroll:true})
}
window.onhashchange=route
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash&&a.hash){e.preventDefault();route()}})
route()
async function playVowel(){
 if($('#play').title==='Jeda')$('#play').click()
 const status=$('#vocalStatus')
 vowel.src='/huruf/'+$('#vocal').dataset.sound+'.mp3'
 status.textContent='Memuat…'
 try{await vowel.play();status.textContent=''}catch{status.textContent='Audio tidak tersedia. Coba lagi.'}
}
