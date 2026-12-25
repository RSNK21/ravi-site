/* The recording in the room. Put an MP3 in the repo and give its path in src;
   the button then plays it here instead of opening the link. */
const room={
  src:'',
  title:'Thillanas of Mysore Prof. Visweswaran',
  note:'His own tillānas, on Apple Music',
  link:'https://music.apple.com/us/album/thillanas-of-mysore-prof-visweswaran/1784435501'
}
/* published releases, as listed in site.js */
const shelf=[
['Gravely Beautiful Ragas','Durbar and Arabhi','Sangeetha Cassettes / Crescendo'],
['Great Ragas','Nayaki and Yadakula Kambhoji','Sangeetha Cassettes'],
['Soul Stirring Ragas','Ahiri and Devagandhaari','Sangeetha Cassettes'],
['Ragas of Dual Identity','Lecture demonstration','Koel Music'],
['Thillanas of Prof. R. Visweswaran','His own compositions','Sangeetha Cassettes / Crescendo',room.link],
['Live in Concert','Live performance','Guild of Transcultural Studies'],
['Saraswati Veena Vaibhava','Veena','Sangeetha Cassettes'],
['The Lost Saraswati','','Saraswati Project'],
['Peace from Panchadashakshari','','Special series'],
['Haridaasa Geetha Vaibhava','','MSIL'],
['Daasa Vandane','','Prabhat Studios'],
['Srinivasa Raaga Lahari','','TTD'],
['Srinivasa Naada Lahari','','TTD']]
const cloth=[['#263f48','#f1f2f0'],['#b69a59','#2b3136'],['#6c7880','#ffffff'],['#d8c69c','#2b3136'],['#4d585f','#f1f2f0']]
const wine=['#6c3035','#f1f2f0']
const el=id=>document.getElementById(id)

/* strings */
const still=matchMedia('(prefers-reduced-motion:reduce)')
const strings=[...document.querySelectorAll('.string')].map((li,i)=>({li,path:li.querySelector('path'),amp:0,t0:0,at:.5,speed:.075-.012*i}))
let running=false,level=()=>0
function draw(s,now){
  const w=1000,mid=30,a=s.amp*Math.exp(-(now-s.t0)/420)+level()*9
  const y=a*Math.cos((now-s.t0)*s.speed),x=s.at*w
  s.path.setAttribute('d',a<.15?`M0 ${mid}H${w}`:`M0 ${mid}Q${x} ${mid+2*y} ${w} ${mid}`)
  return a>=.15
}
function loop(now){
  const moving=strings.map(s=>draw(s,now)).some(Boolean)
  running=moving||document.body.classList.contains('playing')
  if(running)requestAnimationFrame(loop)
}
function wake(){if(!running&&!still.matches){running=true;requestAnimationFrame(loop)}}
function pluck(s,x){if(still.matches)return;s.amp=10;s.t0=performance.now();s.at=x;wake()}
strings.forEach(s=>{
  s.li.addEventListener('pointerenter',e=>pluck(s,Math.min(.9,Math.max(.1,e.clientX/innerWidth))))
  s.li.addEventListener('focusin',()=>pluck(s,.3))
})

/* the recording */
const play=el('play'),sound=el('sound'),label=el('playLabel')
el('what').textContent=room.title+'. '+room.note
if(room.src){
  sound.src=room.src;label.textContent='Play'
  let ctx
  play.addEventListener('click',e=>{
    e.preventDefault()
    if(!ctx){
      ctx=new AudioContext();const an=ctx.createAnalyser(),buf=new Uint8Array(an.fftSize=1024)
      ctx.createMediaElementSource(sound).connect(an);an.connect(ctx.destination)
      level=()=>{if(sound.paused)return 0;an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128));return m/128}
    }
    ctx.resume();sound.paused?sound.play().catch(()=>{el('what').textContent='This recording could not be played'}):sound.pause()
  })
  play.removeAttribute('target');play.setAttribute('role','button')
  sound.onplaying=()=>{document.body.classList.add('playing');label.textContent='Pause';wake()}
  sound.onpause=sound.onended=()=>{document.body.classList.remove('playing');label.textContent='Play'}
}else play.href=room.link

/* shelf */
const spines=shelf.map(([t],i)=>{
  const b=document.createElement('button');b.className='spine';b.title=t
  const [c,k]=i===4?wine:cloth[(i*3+(i>4))%5];b.style.cssText=`--c:${c};--t:${k}`
  b.append(Object.assign(document.createElement('b'),{textContent:t}))
  b.onclick=()=>show(i);el('spines').append(b);return b})
function show(i){
  const [t,d,p,l]=shelf[i]
  spines.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
  el('sTitle').textContent=t;el('sText').textContent=[d,p].filter(Boolean).join(' · ')
  el('sLink').hidden=!l;if(l)el('sLink').href=l
}
show(4)
