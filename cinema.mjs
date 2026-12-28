export const films = 'moonwater orchard bellflower highland ink cirrus sunday canal shrine reef'.split(' ')

// Place the selected MP4 beside this module.
export function cinema(host, {scene='moonwater', speed=1, hue=0, edge='full',
  paused=matchMedia('(prefers-reduced-motion: reduce)').matches}={}) {
  const i=films.indexOf(scene)
  if(i<0) throw new RangeError('Unknown film')
  const box=document.createElement('div')
  box.style.cssText='position:relative;height:100%;overflow:hidden;background:#161717'
  const video=document.createElement('video')
  video.loop=video.muted=video.playsInline=true
  video.setAttribute('aria-hidden','true')
  video.style.cssText='width:100%;height:100%;display:block;object-fit:cover'
  video.style.objectPosition=[34,73,42,68,65,25,20,50,22,50][i]+'% '+[39,47,40,47,56,45,60,57,51,53][i]+'%'
  video.src=new URL(scene+'.mp4',import.meta.url).href
  const retry=document.createElement('button')
  retry.type='button'
  retry.style.cssText='position:absolute;top:45%;left:50%;transform:translateX(-50%);padding:12px 20px;border:0;border-radius:30px;background:white;color:black'
  retry.textContent='Play film'
  retry.hidden=true
  box.append(video)
  if(edge==='light'){
    const fade=document.createElement('div')
    fade.style.cssText='position:absolute;inset:38% 0 0;background:linear-gradient(transparent,#ffffff20 25%,white 88%);pointer-events:none'
    box.append(fade)
  }
  box.append(retry)
  host.append(box)
  let visible=false,closed=false
  function sync(){
    retry.hidden=true
    if(visible&&!paused&&!closed)video.play().catch(e=>{
      if(!closed&&visible&&!paused&&e.name!=='AbortError')retry.hidden=false
    })
    else video.pause()
  }
  retry.onclick=sync
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(box)
  function pace(v){video.defaultPlaybackRate=video.playbackRate=Math.min(2,Math.max(.25,+v))}
  function tint(v){video.style.filter=+v?'hue-rotate('+Number(v)+'deg)':'none'}
  pace(speed);tint(hue)
  box.onpointerdown=e=>{
    if(paused||e.target===retry)return
    const rect=box.getBoundingClientRect()
    const water=[0,7,9].includes(i)
    for(let j=0;j<(water?3:15);j++){
      const mote=document.createElement('span')
      const x=e.clientX-rect.left,y=e.clientY-rect.top
      mote.style.cssText='position:absolute;pointer-events:none;border-radius:50%;left:'+x+'px;top:'+y+'px;'+
        (water?'width:100px;height:30px;border:2px solid #fff9;box-shadow:0 0 12px #fffa':'width:9px;height:5px;background:'+(['#ffe','#fff6a4','#ffd373','#fff','#ec7492','#fff','#d85c14','#fff','#fff'][i])+';box-shadow:0 0 9px #ffecac')
      box.append(mote)
      const a=j*2.4,r=40+Math.random()*77
      const frames=water?[{transform:'translate(-50%,-50%) scale(.05)'},{transform:'translate(-50%,-50%) scale(2)',opacity:0}]:
        [0,.25,.5,.75,1].map(t=>({transform:'translate('+r*Math.cos(a)*t+'px,'+(r*Math.sin(a)*t+110*t*t-60*t)+'px) rotate('+t*450+'deg)',opacity:1-t*t}))
      mote.animate(frames,{duration:1150/video.playbackRate,delay:water?j*156:0,fill:'both',easing:water?'ease-out':'linear'}).onfinish=()=>mote.remove()
    }
  }
  return {pace,tint,play(on){paused=!on;sync();for(const a of box.getAnimations({subtree:true}))on?a.play():a.pause()},
    destroy(){closed=true;observer.disconnect();video.pause();video.removeAttribute('src');video.load();box.remove()}}
}
