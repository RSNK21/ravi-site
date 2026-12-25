/* pointer, rolling labels and the biodata drawer: every page */
(()=>{
/* rolling labels. Add class "rolls" to any other link or button to give it the same movement */
const split=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(t)].map(x=>x.segment):[...t]
document.querySelectorAll('.nav a,.site-foot nav a,.site-head .contact,.string a,.bio-in .name,.rolls').forEach(a=>{
  const text=a.textContent.trim(),roll=document.createElement('span'),sr=document.createElement('span')
  roll.className='roll';roll.setAttribute('aria-hidden','true');sr.className='sr';sr.textContent=text
  split(text).forEach((c,n)=>{const i=document.createElement('i'),s=document.createElement('span');i.style.setProperty('--n',n);s.dataset.c=s.textContent=c;i.append(s);roll.append(i)})
  a.classList.contains('name')?a.replaceWith(sr,roll):a.replaceChildren(sr,roll)
})

/* biodata drawer */
const bio=document.querySelector('.bio')
if(bio){
  const tab=bio.querySelector('.bio-tab'),box=bio.querySelector('.bio-in')
  const set=o=>{bio.classList.toggle('open',o);tab.setAttribute('aria-expanded',o);box.inert=!o}
  set(false)
  tab.onclick=()=>set(!bio.classList.contains('open'))
  addEventListener('keydown',e=>{if(e.key==='Escape'&&bio.classList.contains('open')){set(false);tab.focus()}})
  addEventListener('pointerdown',e=>{if(!bio.contains(e.target))set(false)})
}

/* contrast dot, only where there is a real mouse */
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return
const still=matchMedia('(prefers-reduced-motion:reduce)')
const dot=document.createElement('div');dot.className='dot';dot.setAttribute('aria-hidden','true')
dot.innerHTML='<b><em><span></span><svg viewBox="0 0 14 14"><path d="M3 11l8-8M5 3h6v6"/></svg></em></b>'
document.body.append(dot)
const pill=dot.firstChild,em=pill.firstChild,word=em.firstChild
let x=0,y=0,cx=0,cy=0,raf=0,last=0,says=null
function frame(now){
  const k=still.matches?1:1-Math.exp(-(now-last)/45);last=now
  cx+=(x-cx)*k;cy+=(y-cy)*k
  dot.style.transform=`translate(${cx}px,${cy}px)`
  raf=Math.abs(x-cx)+Math.abs(y-cy)>.1?requestAnimationFrame(frame):0
}
function label(el){
  const t=el&&el.dataset.cursor||''
  if(t===says)return
  says=t;dot.classList.toggle('says',!!t)
  if(t)word.textContent=t
  pill.style.width=t?em.scrollWidth+'px':''
}
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return
  x=e.clientX;y=e.clientY
  if(!dot.classList.contains('on')){cx=x;cy=y;dot.classList.add('on')}
  label(e.target.closest&&e.target.closest('[data-cursor]'))
  if(!raf){last=performance.now()-16;raf=requestAnimationFrame(frame)}
},{passive:true})
document.documentElement.addEventListener('mouseleave',()=>dot.classList.remove('on'))
/* an open dialog covers the page, so the dot moves inside it */
document.querySelectorAll('dialog').forEach(d=>new MutationObserver(()=>{label(null);(d.open?d:document.body).append(dot)}).observe(d,{attributes:true,attributeFilter:['open']}))
})()
