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
['Facets of Music','English · 2007','Ananya Publications','assets/img/book-facets-of-music.jpg'],
['Vaggeya Visweswari','Kannada','His own compositions with commentary. Prism Publications.','assets/img/book-vaggeya-visweswari.jpg'],
['Shyamakrishna Vaggeya Vyakhyana','Kannada','Commentary on the compositions of Shyama Shastri.','assets/img/book-shyamakrishna.jpg'],
['Sangeetha Shashtra Chinthana Rasayana','Kannada · 2015','Forty essays on the practice of Karnatak music.','assets/img/book-chinthana-rasayana.jpg']]
const awards=`2024|Sangeetha Vidya Nidhi|JSS Sangeetha Sabha Trust, Mysuru
2024|Sangeetha Shastra Ratna, Mysore K. Vasudevachar Award of Excellence|25 March
2024|Ganayogi Bhairavi Kempegowda Prashasti|15 March · Bengaluru
2024|Akademi Ratna, Fellowship of the Sangeet Natak Akademi|Conferred by the President of India · 6 March · New Delhi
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
return {i,id:'RV-'+String(i+1).padStart(3,'0'),t:[title,r+' ālāpana','Tāna in '+r,'Exploring '+r,r+' rāga, tāna, pallavi'][n],k,r,c:n?'':c,tala:n===4?'Ādi':n?'':tala,y,v,era:10*Math.floor(y/10)+'s',duration:([6,9,5,24,33][n]+i%8)+':'+String((i*17+13)%60).padStart(2,'0')}})


const $=id=>document.getElementById(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/aa/g,'a').replace(/dhurbar|darbar/g,'durbar')
const clean=s=>norm(s).replace(/sh/g,'s').replace(/th/g,'t').replace(/ee/g,'i').replace(/[^a-z0-9]/g,'')
const match=(s,q)=>q.trim().split(/\s+/).every(w=>clean(w)?clean(s).includes(clean(w)):s.includes(w))
const icon={
  star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 6l-6 6 6 6"/></svg>',
  right:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 6l6 6-6 6"/></svg>'
}

/* menu */
const nav=$('nav'),menu=$('menu')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})

/* dialog */
function modal(s){$('content').innerHTML=s;if(!$('pop').open)$('pop').showModal();$('pop').scrollTop=0}
$('close').onclick=()=>$('pop').close()
$('pop').addEventListener('click',e=>{if(e.target===$('pop'))$('pop').close()})
const go=(page,id)=>{location.href=page+'.html'+(id?'#'+id:'')}

/* books */
if($('shelf'))$('shelf').innerHTML=books.map(([t,l,d,p],i)=>'<article id="book'+i+'"><div class="cover"><img alt="Cover of '+t+'" src="'+p+'" loading="lazy"></div><small>'+l+'</small><h4>'+t+'</h4><p class="muted">'+d+'</p></article>').join('')

/* honours */
if($('roll')){
  const dated=awards.filter(a=>a[0]),undated=awards.filter(a=>!a[0])
  const row=([y,t,d])=>{const i=awards.findIndex(a=>a[1]===t&&a[2]===d);return '<div class="award'+(y?'':' undated')+'" id="a'+i+'"><b>'+(y||'Undated')+'</b><div><strong>'+t+'</strong><span>'+d+'</span></div></div>'}
  $('roll').innerHTML=dated.map(row).join('')
  $('roll2').innerHTML=undated.map(row).join('')
}

/* timeline */
const life=[['1931','Born in Mysuru. He would teach himself both the voice and the veena.'],['1981','Sri Vyasaraja Dharma Samsthanam, Sosale, confers the title Sangeetha Sarvabhouma.'],['2000','Sri Krishna Gana Sabha, Chennai, honours him with Sangeetha Choodamani.'],['2005','Receives the Karnataka Rajyotsava Award.'],['2007','Ananya Publications publishes Facets of Music in English.'],['2015','Forty Kannada essays appear as Sangeetha Shashtra Chinthana Rasayana. An honorary doctorate follows in Mysuru.'],['2024','On 6 March the President of India confers on him the Akademi Ratna, the Fellowship of the Sangeet Natak Akademi. In December he presides over the 29th JSS Music Conference in Mysuru and receives the title Sangeetha Vidya Nidhi.']]
if($('timeline'))$('timeline').innerHTML=life.map(([y,t])=>'<div><h3>'+y+'</h3><p>'+t+'</p></div>').join('')

/* gallery */
const photos=[
 ['akademi-ratna','Receiving the Akademi Ratna from the President of India, 2024'],['hero-singing','Singing as he plays'],['concert-close','At the veena, in concert'],
 ['honour-kalam','With Dr. A. P. J. Abdul Kalam at a felicitation'],['concert-2022-b','Explaining a phrase, 2022'],['veena-still','The yāḷi head and kudam of his veena'],
 ['concert-seated','Seated for the recital'],['honour-felicitation','A felicitation on stage'],['concert-2022-a','In concert, 2022'],
 ['with-veena','With his veena'],['concert-trio','With his accompanists'],['portrait','Portrait'],
 ['concert-2022-c','Singing to the hall, 2022'],['concert-listening','Listening to the instrument'],['vaggeya-visweswari-art','Painting from Vaggeya Visweswari']]
const src=n=>'assets/img/'+n+'.jpg'
if($('photos'))$('photos').innerHTML=photos.map(([p,c],i)=>'<button onclick="photo('+i+')"><img src="'+src(p)+'" alt="'+c+'" loading="lazy"><span>'+c+'</span></button>').join('')
function photo(i){const n=photos.length,[p,c]=photos[i];modal('<img class="large" src="'+src(p)+'" alt="'+c+'"><div class="pop-nav"><button aria-label="Previous photograph" onclick="photo('+((i+n-1)%n)+')">'+icon.left+'</button><span>'+c+' · '+(i+1)+' of '+n+'</span><button aria-label="Next photograph" onclick="photo('+((i+1)%n)+')">'+icon.right+'</button></div>')}

/* music library */
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('rvSaved')||'[]'))}catch{}
let local=[],tab='demo',page=0,list=[],queue=[],idx=0
const filters={raga:['r','All rāgas'],composer:['c','All composers'],era:['era','All decades'],type:['k','All forms']}
const describe=r=>[r.id,r.t,r.r,r.k,r.c,r.tala,r.y,r.v,r.d,r.p].filter(Boolean).join(' ')
if($('tracks')){
  for(let [id,[field,label]] of Object.entries(filters))$(id).innerHTML='<option value="">'+label+'</option>'+[...new Set(demo.map(r=>r[field]).filter(Boolean))].sort((a,b)=>a.localeCompare(b)).map(x=>'<option>'+x+'</option>').join('')
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;reset()})
  $('prev').onclick=()=>move(page-1);$('next').onclick=()=>move(page+1)
  $('q').oninput=()=>render();document.querySelectorAll('.filters select').forEach(x=>x.onchange=()=>render())
  $('pick').onchange=e=>{for(let f of e.target.files)if(/\.mp3$/i.test(f.name))local.push({i:local.length,t:f.name.slice(0,-4),d:'MP3 on this device · '+(f.size/1e6).toFixed(1)+' MB',url:URL.createObjectURL(f)});e.target.value='';tab='local';reset()}
  render()
}
function reset(){for(let id of [...Object.keys(filters),'sort'])$(id).selectedIndex=0;$('q').value='';render()}
function render(start=true){
  if(start)page=0
  const rich=['demo','saved'].includes(tab)
  document.querySelector('[data-tab=saved]').textContent='Saved ('+saved.size+')'
  document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('chosen',b.dataset.tab===tab);b.setAttribute('aria-selected',b.dataset.tab===tab)})
  for(let id in filters)$(id).hidden=!rich
  $('sort').hidden=!rich
  const source={demo,albums,saved:demo.filter(r=>saved.has(r.i)),local}[tab]
  list=source.filter(r=>match(describe(r),$('q').value)&&(!rich||Object.entries(filters).every(([id,[f]])=>!$(id).value||$(id).value===r[f])))
  if(rich&&$('sort').selectedIndex)list.sort([null,(a,b)=>b.y-a.y,(a,b)=>a.y-b.y,(a,b)=>a.t.localeCompare(b.t)][$('sort').selectedIndex])
  const total=Math.ceil(list.length/10);page=Math.min(page,Math.max(total-1,0))
  $('count').textContent=list.length?(page*10+1)+'–'+Math.min(list.length,page*10+10)+' of '+list.length+' '+(rich?'sample records':tab==='albums'?'releases':'files'):'No results'
  $('tracks').innerHTML=list.slice(page*10,page*10+10).map(r=>rich?
    '<div class="entry"><button class="track" onclick="detail('+r.i+')"><span class="id num">'+r.id+'</span><span><strong>'+r.t+'</strong><span class="meta">'+r.r+' · <span class="num">'+r.y+'</span></span></span><span class="form">'+r.k+'<span class="meta">'+(r.c||r.tala||'')+'</span></span><span class="venue">'+r.v+'</span><span class="dur num">'+r.duration+'</span></button><button class="star" aria-label="Save '+r.id+'" aria-pressed="'+saved.has(r.i)+'" onclick="save('+r.i+')">'+icon.star+'</button></div>':
    '<div class="entry"><button class="track simple" onclick="'+(tab==='albums'?'album('+r.id+')':'start('+r.i+')')+'"><span><strong>'+esc(r.t)+'</strong><span class="meta">'+esc(r.d)+'</span></span><span>'+icon.arrow+'</span></button></div>').join('')
    ||'<p class="note muted">'+(!source.length?(tab==='saved'?'Use the star beside a record to keep it here.':'Choose Open MP3s to listen to files on this device.'):'Try a broader search or reset the filters.')+'</p>'
  $('nums').innerHTML=Array.from({length:total},(_,i)=>'<button class="num'+(i===page?' chosen':'')+'" onclick="move('+i+')">'+(i+1)+'</button>').join('')
  $('prev').disabled=!page;$('next').disabled=page+1>=total
  $('note').textContent=rich?'Select a row to see its full record. Saved records stay in this browser.':tab==='albums'?'Published releases from his discography.':'MP3s stay on this device and are cleared when you leave the page.'
}
function move(i){page=i;render(false);$('count').scrollIntoView({block:'center'})}
function save(i){saved.has(i)?saved.delete(i):saved.add(i);try{localStorage.setItem('rvSaved',JSON.stringify([...saved]))}catch{}if($('tracks'))render(false)}
function detail(i){const r=demo[i];modal('<p class="eyebrow">Sample record · '+r.id+'</p><h3>'+r.t+'</h3>'+Object.entries({'Rāga':r.r,'Composer':r.c,'Tāḷa':r.tala,'Form':r.k,'Location':r.v,'Year':r.y,'Duration':r.duration}).filter(x=>x[1]).map(([x,y])=>'<div class="fact"><span>'+x+'</span><span class="num">'+y+'</span></div>').join('')+'<p class="muted" style="margin-top:16px">This record shows how the catalogue will look. No audio is attached.</p><div class="actions"><button class="btn" onclick="save('+i+');detail('+i+')">'+(saved.has(i)?'Remove from saved':'Save this record')+'</button></div>')}
function album(i){const r=albums[i];modal('<p class="eyebrow">Published release</p><h3>'+r.t+'</h3><p>'+r.d+'</p><p class="muted">'+r.p+'</p><div class="actions"><a class="link" target="_blank" rel="noopener" href="'+(i===4?'https://music.apple.com/us/album/thillanas-of-mysore-prof-visweswaran/1784435501':'https://www.veenamaestrovisweswaran.com/albums')+'">'+(i===4?'Listen on Apple Music':'Discography details')+'</a></div>')}

/* player */
const audio=$('sound')
function start(i){queue=list.slice();idx=queue.indexOf(local[i]);play()}
function play(){const r=queue[idx];$('player').hidden=false;document.body.style.paddingBottom='96px';$('now').textContent=r.t;audio.src=r.url;audio.play().catch(()=>{if(audio.error)$('now').textContent='Cannot play '+r.t})}
function step(n){idx=(idx+n+queue.length)%queue.length;play()}
audio.onended=()=>{if(idx<queue.length-1)step(1)}
function stopAudio(){audio.pause();$('player').hidden=true;document.body.style.paddingBottom=''}
function listen(){
  if(!$('player').hidden){audio.paused?audio.play():audio.pause();return}
  modal('<p class="eyebrow">Listen</p><h3>Thillanas of Mysore Prof. Visweswaran</h3><p>His tillānas, published as an album, are on Apple Music.</p><div class="actions"><a class="btn" target="_blank" rel="noopener" href="https://music.apple.com/us/album/thillanas-of-mysore-prof-visweswaran/1784435501">Open on Apple Music</a><a class="link" href="music.html">Music library</a></div>')
}
$('listen').onclick=listen
audio.addEventListener('playing',()=>$('listenLabel').textContent='Pause')
audio.addEventListener('pause',()=>$('listenLabel').textContent=$('player').hidden?'Listen':'Resume')

/* archive search */
const data=[...books.map(([t,l,d],i)=>['Books',t,l+' · '+d,"go('books','book"+i+"')"]),...albums.map(a=>['Albums',a.t,a.d,'album('+a.id+')']),...awards.map(([y,t,d],i)=>['Honours',t,(y?y+' · ':'')+d,"go('awards','a"+i+"')"]),['Biography','A singing veena','Gāyaki, left-hand technique, University of Mysore, 1931, Sanskrit, Telugu and Kannada',"go('about')"],...demo.map(r=>['Sample records',r.t,r.id+' · '+r.r+' · '+r.v+' · '+r.y+' · '+(r.c||r.k),'detail('+r.i+')',describe(r)])]
function search(){
  const term=$('find').value,scope=$('scope').value
  const results=data.filter(([k,t,d,a,info])=>(scope==='All sources'||scope===k)&&match([k,t,d,info].join(' '),term))
  $('hits').innerHTML='<p class="muted num">'+results.length+' results</p>'+results.map(([k,t,d,a])=>'<button class="hit" onclick="'+a+'"><small>'+k+'</small><span><strong>'+t+'</strong><span class="meta">'+d+'</span></span>'+icon.arrow+'</button>').join('')
}
if($('find')){
  for(const t of ['Kalyāṇi','Tyāgarāja','Kannada','2024','Gāyaki']){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{$('find').value=t;$('scope').selectedIndex=0;search()};$('chips').append(b)}
  $('find').oninput=$('scope').onchange=search;search()
}

/* arriving at #book2 or #a5: bring it into view */
addEventListener('load',()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t){t.scrollIntoView({block:'center'});t.animate([{backgroundColor:'rgba(196,154,79,.28)'},{backgroundColor:'transparent'}],{duration:2400,easing:'ease-out'})}})
