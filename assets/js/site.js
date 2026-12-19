const single=false;const names={"index": "Home", "about": "The Maestro", "music": "Music Library", "works": "V\u0101gg\u0113yak\u0101ra", "books": "Books & Writings", "awards": "Honours", "years": "Through the Years", "media": "Media", "archive": "Digital Archive", "contact": "Contact"};

const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/aa/g,'a').replace(/dhurbar|darbar/g,'durbar').replace(/devagandhari/g,'devagandhari')
$('menu').onclick=()=> $('menu').setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
document.querySelector('nav').onclick=()=>{document.querySelector('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)}
const albums=[
['Gravely Beautiful Ragas','Durbar · Arabhi','Sangeetha Cassettes / Crescendo'],
['Great Ragas','Nayaki · Yadakula Kambhoji','Sangeetha Cassettes'],
['Soul Stirring Ragas','Ahiri · Devagandhaari','Sangeetha Cassettes'],
['Ragas of Dual Identity','Lecture demonstration','Koel Music','Lecture demos'],
['Thillanas of Prof. R. Visweswaran','Compositions','Sangeetha Cassettes / Crescendo'],
['R. Visweswaran, Live in Concert','Live performance','Guild of Transcultural Studies','Concerts'],
['Saraswati Veena Vaibhava','Veena','Sangeetha Cassettes'],
['The Lost Saraswati','Saraswati Project','Saraswati Project'],
['Peace from Panchadashakshari','Special series','Special series'],
['Haridaasa Geetha Vaibhava','MSIL','MSIL'],['Daasa Vandane','Prabhat Studios','Prabhat Studios'],['Srinivasa Raaga Lahari','TTD','TTD'],['Srinivasa Naada Lahari','TTD','TTD']
].map(([t,d,p,k='Albums'],id)=>({t,d,p,k,id}))
const books=[
['Facets of Music','English · 2007','Ananya Publications','assets/img/photo-16.jpg'],
['Vaggeya Visweswari','Kannada','His own compositions with commentary. Prism Publications.','assets/img/photo-17.jpg'],
['Shyamakrishna Vaggeya Vyakhyana','Kannada','Commentary on the compositions of Shyama Shastri.','assets/img/photo-18.jpg'],
['Sangeetha Shashtra Chinthana Rasayana','Kannada · 2015','Forty essays on the practice of Karnatak music.','assets/img/photo-19.jpg']]
if($('shelf'))$('shelf').innerHTML=books.map(([t,l,d,p],i)=>'<article id="book'+i+'"><img alt="" src="'+p+'"><br><small>'+l+'</small><h4>'+t+'</h4><p class=sub>'+d+'</p></article>').join('')
const awards=`2024|Sangeetha Vidya Nidhi|JSS Sangeetha Sabha Trust, Mysuru
2024|Sangeetha Shastra Ratna, Mysore K. Vasudevachar Award of Excellence|25 March
2024|Ganayogi Bhairavi Kempegowda Prashasti|15 March · Bengaluru
2024|Sangeet Ratna|Sangeet Natak Akademi
2024|Veena Vaggeya Vibhushana|12 January · Kalasandesha Pratishtana
2015|Honorary doctorate|Karnataka State Dr. Gangubai Hangal Music and Performing Arts University
2014|T. Chowdiah National Award|Government of Karnataka
2014|Pandit Bhimsen Joshi Award|University of Mysore
2005|Rajyotsava Award|Government of Karnataka
2002|Rajya Sangeetha Vidwan|Government of Karnataka
2000|Sangeetha Choodamani|Sri Krishna Gana Sabha, Chennai
1981|Sangeetha Sarvabhouma|Sri Vyasaraja Dharma Samsthanam, Sosale
|Tagore National Award|Sangeet Natak Akademi
|Sangeeta Vidya Nidhi|Andhra Music Academy
|Naada Shri|Bangalore Gayana Samaaja
|Veena Vaadana Tattvajna|National Veena Foundation
|Vainiki Gayaka Lakshya Lakshana Sarvabhouma|Tirupathi
|Naada Nidhi|SGS Datta Peetha
|Veena Gana Vaggeya Maharshi|National Veena Conference, Mantralaya
|Sangeeta Vedanta Dhureena|S.R.K.L.M.
|Kannada Ratna|Navika, Vishwa Kannada Sammelana
|SVN Rao National Award|Ramasava Mandali Trust, Bangalore
|Bharathi Thyagaraja Samman|Sri Sringeri Sharada Peetham
|Shrikantha Shankara National Award|RK Srikanthan Trust`.split('\n').map(x=>x.split('|'))
if($('years'))$('years').innerHTML=awards.map(([y,t,d],i)=>'<div class=award id="a'+i+'"><b>'+(y||'◇')+'</b><div><strong>'+t+'</strong><span class=meta>'+d+'</span></div></div>').join('')
const photoList=['assets/img/photo-15.jpg','assets/img/photo-14.jpg','assets/img/photo-10.jpg','assets/img/photo-13.jpg','assets/img/photo-09.jpg','assets/img/photo-08.jpg','assets/img/photo-20.jpg','assets/img/photo-04.jpg','assets/img/photo-03.jpg']
const caps=['On stage','At the microphone','Portrait in a shawl','Veena recital','The instrument','In performance','Portrait','A seated recital','The veena in concert']
if($('photos'))$('photos').innerHTML=photoList.map((p,i)=>'<button onclick="photo('+i+')"><img src="'+p+'" alt="'+caps[i]+'"></button>').join('')
function photo(i){modal('<img class=large src="'+photoList[i]+'" alt="'+caps[i]+'"><div class="row page"><button onclick="photo('+((i+8)%9)+')">←</button>'+caps[i]+' · '+(i+1)+'/9<button onclick="photo('+((i+1)%9)+')">→</button></div>')}
if($('timeline'))$('timeline').innerHTML=[['1931','Born in Mysuru. As a musician he would pursue both the voice and the veena.'],['1981','Sri Vyasaraja Dharma Samsthanam, Sosale, confers Sangeetha Sarvabhouma.'],['2000','Sri Krishna Gana Sabha in Chennai honours him with Sangeetha Choodamani.'],['2005','Receives the Karnataka Rajyotsava Award.'],['2007','Ananya Publications publishes Facets of Music in English.'],['2015','A collection of forty Kannada essays appears in print. He also receives an honorary doctorate in Mysuru.'],['2024','Presides over the 29th JSS Music Conference in Mysuru and receives the title Sangeetha Vidya Nidhi.']].map(([y,t])=>'<div><h3>'+y+'</h3><p>'+t+'</p></div>').join('')+'<a class=link href="#awards">Explore honours and sources →</a>'
const tunes=`Vātāpi Gaṇapatim|Haṃsadhvani|Muttusvāmi Dīkṣita|Ādi
Endarō Mahānubhāvulu|Śrī|Tyāgarāja|Ādi
Kṛṣṇa Nī Bēgane Bārō|Yamunā Kalyāṇi|Vyāsarāya|Miśra Cāpu
Nagumōmu Ganalēni|Abhēri|Tyāgarāja|Ādi
Mīnākṣi Mē Mudam|Pūrvikalyāṇi|Muttusvāmi Dīkṣita|Ādi
Brōcēvārevarurā|Khamās|Mysore Vāsudēvācārya|Ādi
Nidhi Cāla Sukhamā|Kalyāṇi|Tyāgarāja|Miśra Cāpu
Śrī Subrahmaṇyāya|Kāmbhōji|Muttusvāmi Dīkṣita|Rūpaka
Marivērē Gati|Ānandabhairavi|Śyāma Śāstri|Miśra Cāpu
Jagadōddhāraṇa|Kāpi|Purandaradāsa|Ādi
Cakkani Rāja|Kharaharapriya|Tyāgarāja|Ādi
Akṣayaliṅgavibhō|Śaṅkarābharaṇa|Muttusvāmi Dīkṣita|Miśra Cāpu
Dudukugala|Gauḷa|Tyāgarāja|Ādi
Sādhincenē|Ārabhi|Tyāgarāja|Ādi
Dāricūcuṭaku|Śuddha Sāvēri|Tyāgarāja|Ādi
Śrī Kāntimatīm|Hēmavati|Muttusvāmi Dīkṣita|Ādi
Banturīti|Haṃsanādam|Tyāgarāja|Ādi
Sāmajavaragamana|Hindōḷa|Tyāgarāja|Ādi
Kōluvaiyunnāḍē|Bhairavi|Tyāgarāja|Ādi
Raghuvaṃśa Sudhā|Kadanakutūhala|Patnam Subramania Iyer|Ādi`.split('\n').map(x=>x.split('|'))
const forms=['Composition','Rāga ālāpana','Tāna','Lecture demonstration','Rāga, tāna, pallavi']
const demo=Array.from({length:100},(_,i)=>{
let n=i%5,j=(Math.floor(i/5)+7*n)%20,[title,r,c,tala]=tunes[j],y=1965+(i*23)%60,k=forms[n],v=['Mysuru','Chennai','Bengaluru','Mumbai','Hyderabad','New Delhi','Pune'][i*3%7]
return {i,id:'RV-'+String(i+1).padStart(3,'0'),t:[title,r+' ālāpana','Tāna in '+r,'Exploring '+r,r+' rāga, tāna, pallavi'][n],k,r,c:n?'':c,tala:n===4?'Ādi':n?'':tala,y,v,era:10*Math.floor(y/10)+'s',duration:([6,9,5,24,33][n]+i%8)+':'+String((i*17+13)%60).padStart(2,'0'),pic:photoList[[5,1,4,0,3,8,7][i%7]]}})
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('rvSaved')||'[]'))}catch{}
let local=[],tab='demo',page=0,list=[],queue=[],idx=0
const filters={raga:['r','All rāgas'],composer:['c','All composers'],era:['era','All decades'],type:['k','All forms']}
if($('tracks'))for(let [id,[field,label]] of Object.entries(filters))$(id).innerHTML='<option value="">'+label+'</option>'+[...new Set(demo.map(r=>r[field]).filter(Boolean))].sort((a,b)=>a.localeCompare(b)).map(x=>'<option>'+x+'</option>').join('')
function reset(){for(let id of [...Object.keys(filters),'sort'])$(id).selectedIndex=0;$('q').value='';render()}
function change(t){tab=t;reset()}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>change(b.dataset.tab))
const clean=s=>norm(s).replace(/sh/g,'s').replace(/th/g,'t').replace(/ee/g,'i').replace(/[^a-z0-9]/g,'')
const match=(s,q)=>q.trim().split(/\s+/).every(w=>clean(w)?clean(s).includes(clean(w)):s.includes(w))
const describe=r=>[r.id,r.t,r.r,r.k,r.c,r.tala,r.y,r.v,r.d,r.p].filter(Boolean).join(' ')
function render(start=true){
if(start)page=0
let rich=['demo','saved'].includes(tab)
document.querySelector('[data-tab=saved]').textContent='Saved ('+saved.size+')'
document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('chosen',b.dataset.tab===tab))
for(let id in filters)$(id).hidden=!rich
$('sort').hidden=!rich
let source={demo,albums,saved:demo.filter(r=>saved.has(r.i)),local}[tab]
list=source.filter(r=>match(describe(r),$('q').value)&&(!rich||Object.entries(filters).every(([id,[f]])=>!$(id).value||$(id).value===r[f])))
if(rich&&$('sort').selectedIndex)list.sort([null,(a,b)=>b.y-a.y,(a,b)=>a.y-b.y,(a,b)=>a.t.localeCompare(b.t)][$('sort').selectedIndex])
let total=Math.ceil(list.length/10);page=Math.min(page,Math.max(total-1,0))
$('count').textContent=list.length?(page*10+1)+'–'+Math.min(list.length,page*10+10)+' of '+list.length+' '+(rich?'sample recordings':tab==='albums'?'releases':'files'):'No results'
$('tracks').innerHTML=list.slice(page*10,page*10+10).map((r,i)=>rich?
'<div class=entry><button class=track onclick="detail('+r.i+')"><img alt="" src="'+r.pic+'"><span><strong>'+r.t+'</strong><span class=meta>'+r.id+' · '+r.r+' · '+r.y+'</span></span><span class=form>'+r.k+'<span class=meta>'+(r.c||r.tala||'')+'</span></span><span class=venue>'+r.v+'</span><span>'+r.duration+'</span></button><button class=star aria-label="Save '+r.id+'" aria-pressed="'+saved.has(r.i)+'" onclick="save('+r.i+')">'+(saved.has(r.i)?'★':'☆')+'</button></div>':
'<button class=track onclick="'+(tab==='albums'?'album('+r.id+')':'start('+r.i+')')+'"><span><strong>'+esc(r.t)+'</strong><span class=meta>'+esc(r.d)+'</span></span><span>'+(tab==='albums'?'↗':'▶')+'</span></button>').join('')||'<p>'+(!source.length?(tab==='saved'?'Use the star beside a recording to save it here.':'Choose Open MP3s to listen to files on your device.'):'Try a broader search or reset the filters.')+'</p>'
$('numbers').innerHTML=Array.from({length:total},(_,i)=>'<button class="'+(i===page?'chosen':'')+'" onclick="move('+i+')">'+(i+1)+'</button>').join('')
$('prev').disabled=!page;$('next').disabled=page+1>=total
$('note').textContent=rich?'Select a row to see the full sample record. Stars save selections in this browser when storage is available.':tab==='albums'?'Published releases from the artist’s discography.':'MP3s stay on your device until you reload or close this page.'
}
function move(i){page=i;render(false);$('musicTop')?.scrollIntoView();$('count').scrollIntoView({block:'center'})}
if($('prev'))$('prev').onclick=()=>move(page-1);if($('next'))$('next').onclick=()=>move(page+1)
if($('q'))$('q').oninput=()=>render();document.querySelectorAll('.filters select').forEach(x=>x.onchange=()=>render())
function save(i){saved.has(i)?saved.delete(i):saved.add(i);try{localStorage.setItem('rvSaved',JSON.stringify([...saved]))}catch{}render(false)}
function modal(s){$('content').innerHTML=s;if(!$('pop').open)$('pop').showModal();$('pop').scrollTop=0}
function detail(i){let r=demo[i];modal('<small>Fictional recording · '+r.id+'</small><h3>'+r.t+'</h3>'+Object.entries({'Rāga':r.r,'Composer':r.c,'Tāḷa':r.tala,'Form':r.k,'Location':r.v,'Year':r.y,'Duration':r.duration}).filter(x=>x[1]).map(([x,y])=>'<div class=fact><span>'+x+'</span>'+y+'</div>').join('')+'<p class=sub>This record illustrates the catalogue layout. No audio is attached.</p><button class=btn onclick="save('+i+');detail('+i+')">'+(saved.has(i)?'★ Remove from saved':'☆ Save recording')+'</button>')}
function album(i){let r=albums[i];modal('<small>Published release</small><h3>'+r.t+'</h3><p>'+r.d+'</p><p>'+r.p+'</p><a class=link target=_blank href="'+(i===4?'https://music.apple.com/us/album/thillanas-of-mysore-prof-visweswaran/1784435501':'https://www.veenamaestrovisweswaran.com/albums')+'">'+(i===4?'Listen on Apple Music':'Artist’s discography')+' ↗</a>')}
if($('pick'))$('pick').onchange=e=>{for(let f of e.target.files)if(/\.mp3$/i.test(f.name))local.push({i:local.length,t:f.name.slice(0,-4),d:'Local MP3 · '+(f.size/1e6).toFixed(1)+' MB',url:URL.createObjectURL(f)});e.target.value='';change('local')}
function start(i){queue=list.slice();idx=queue.indexOf(local[i]);play()}
const audio=$('sound')
function play(){let r=queue[idx];$('player').hidden=false;document.body.style.paddingBottom='125px';$('now').textContent=r.t;audio.src=r.url;audio.play().catch(()=>{if(audio.error)$('now').textContent='Cannot play '+r.t})}
function step(n){idx=(idx+n+queue.length)%queue.length;play()}
audio.onended=()=>{if(idx<queue.length-1)step(1)}
function stopAudio(){audio.pause();$('player').hidden=true;document.body.style.paddingBottom=''}
const data=[...books.map(([t,l,d],i)=>['Books',t,l+' · '+d,"go('books','book"+i+"')"]),...albums.map(a=>['Albums',a.t,a.d,'album('+a.id+')']),...awards.map(([y,t,d],i)=>['Honours',t,y+' '+d,"go('awards','a"+i+"')"]),['Biography','A singing veena','Gāyaki, left-hand technique, University of Mysore, 1931, Sanskrit, Telugu and Kannada',"go('about')"],...demo.map(r=>['Sample recordings',r.t,r.id+' · '+r.r+' · '+r.v+' · '+r.y+' · '+(r.c||r.k),'detail('+r.i+')',describe(r)])]
function search(){
let term=$('find').value,scope=$('scope').value
let results=data.filter(([k,t,d,a,info])=>(scope==='All sources'||scope===k)&&match([k,t,d,info].join(' '),term))
$('hits').innerHTML='<p class=sub>'+results.length+' results</p>'+results.map(([k,t,d,a])=>'<button class=track onclick="'+a+'"><span><small>'+k+'</small><strong>'+t+'</strong><span class=meta>'+d+'</span></span><span>→</span></button>').join('')
}
if($('chips'))for(let t of ['Kalyāṇi','Tyāgarāja','Kannada','2024','Gāyaki']){let b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>{$('find').value=t;$('scope').selectedIndex=0;search()};$('chips').append(b)}
if($('find'))$('find').oninput=$('scope').onchange=search
function route(){
let [key,target]=location.hash.slice(1).split('/')
if(!Object.hasOwn(names,key))key=document.body.dataset.start||'index'
document.querySelectorAll('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===key))
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.getAttribute('href')===(single?'#'+key:key+'.html')))
document.body.classList.toggle('atHome',key==='index');document.title=names[key]+' | Dr. R. Visweswaran'
document.querySelector('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)
if(key==='archive')search()
window.scrollTo({top:0,behavior:'instant'})
if(target&&$(target)){if(key==='awards')$('history').open=true;$(target).scrollIntoView({block:'center',behavior:'instant'});$(target).animate([{backgroundColor:'#e6c597'},{backgroundColor:'transparent'}],2500)}
}
function go(key,id){if(!single){location.href=key+'.html'+(id?'#'+key+'/'+id:'');return}location.hash=key+(id?'/'+id:'')}
window.onhashchange=route;if($('tracks'))render();route()
const nav=document.querySelector('nav'),menu=$('menu'),scenes=[document.querySelectorAll('.scene')[1],document.querySelectorAll('.scene')[2],document.querySelectorAll('.scene')[0]],reduce=matchMedia('(prefers-reduced-motion: reduce)')
let current=0,clock
function slide(n){scenes[current].classList.remove('showing');current=(current+n+3)%3;scenes[current].classList.add('showing');$('number').textContent='0'+(current+1);if(clock)timer(true)}
function timer(on){clearInterval(clock);clock=on?setInterval(()=>{if(!document.hidden&&document.body.classList.contains('atHome')&&!nav.classList.contains('open')&&!$('pop').open)slide(1)},10500):null;$('motion').textContent=on?'Ⅱ':'▷';$('motion').setAttribute('aria-label',on?'Pause slideshow':'Start slideshow');document.body.classList.toggle('still',!on)}
if($('motion')){$('motion').onclick=()=>timer(!clock);timer(!reduce.matches)}
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu';document.body.classList.toggle('locked',on);if(on)nav.querySelector('a').focus({preventScroll:true});else menu.focus({preventScroll:true})}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=e=>{if(e.target.closest('a'))toggle(false)}
document.addEventListener('keydown',e=>{if(!nav.classList.contains('open'))return;if(e.key==='Escape')toggle(false);if(e.key==='Tab'){let last=nav.querySelector('a:last-child');if(e.shiftKey&&document.activeElement===menu){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();menu.focus()}}})
window.addEventListener('hashchange',()=>{if(document.body.classList.contains('locked'))toggle(false)})
nav.querySelectorAll('a').forEach((a,i)=>{const preview=()=>{$('navPhoto').src=photoList[[8,2,5,3,4,6,1,7,0,2][i]]};a.onmouseenter=a.onfocus=preview})
function listen(){
 if(!$('player').hidden){if(audio.paused)audio.play();else audio.pause();return}
 modal('<small>Listen</small><h3>Thillanas of Mysore Prof. Visweswaran</h3><a class=link target=_blank rel=noopener href="https://music.apple.com/us/album/thillanas-of-mysore-prof-visweswaran/1784435501">Open album on Apple Music ↗</a><p>To play recordings from your device, choose one or more MP3s. Your files stay on this device.</p><button class=btn onclick="choose()">Choose MP3s</button>')
}
function choose(){$('pop').close();if($('pick'))$('pick').click();else location.href='music.html'}
const label=t=>document.querySelector('.listen').lastChild.textContent=' '+t
audio.addEventListener('playing',()=>label('Pause'));audio.addEventListener('pause',()=>label($('player').hidden?'Listen':'Resume'))
