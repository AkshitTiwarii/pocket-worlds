/*! pocket-worlds v0.0.0 | MIT License | https://akshittiwari.cv */
export const films = 'moonwater orchard bellflower highland ink cirrus sunday canal shrine reef road salt afterhours harbour elm summit lumen'.split(' ')

// Place the selected MP4 beside this module.
/** Play an illustrated scene in a host element.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function cinema(host, {showCredit=false,scene='moonwater', speed=1, hue=0, edge='full',fall='off',flight='off',density=1,
  paused=matchMedia('(prefers-reduced-motion: reduce)').matches}={}) {
  const i=films.indexOf(scene)
  if(i<0) throw new RangeError('Unknown film')
  const box=document.createElement('div')
  box.style.cssText='position:relative;height:100%;overflow:hidden;background:#161717'
  const video=document.createElement('video')
  video.loop=video.muted=video.playsInline=true
  video.setAttribute('aria-hidden','true')
  video.style.cssText='width:100%;height:100%;display:block;object-fit:cover'
  video.style.objectPosition=[34,73,42,68,65,25,20,50,22,50,50,59,50,54,50,35,51][i]+'% '+[39,47,40,47,56,45,60,57,51,53,77,52,64,59,52,62,50][i]+'%'
  video.src=new URL(scene+'.mp4',import.meta.url).href
  const retry=document.createElement('button')
  retry.type='button'
  retry.style.cssText='position:absolute;top:45%;left:50%;transform:translateX(-50%);padding:12px 20px;border:0;border-radius:30px;background:white;color:black'
  retry.textContent='Play film'
  retry.hidden=true
  box.append(video)
  const effects=atmosphere(box,video)
  effects.set({fall,flight,density})
  if(edge==='light'){
    const fade=document.createElement('div')
    fade.style.cssText='position:absolute;inset:38% 0 0;background:linear-gradient(transparent,#ffffff20 25%,white 88%);pointer-events:none'
    box.append(fade)
  }
  box.append(retry)
  host.append(box)
 const credit = createCredit({ showCredit })
 if (credit) host.append(credit)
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
    const water=[0,7,9,11,13].includes(i)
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
  return {layers:effects.set,pace,tint,play(on){paused=!on;sync();for(const a of box.getAnimations({subtree:true}))on?a.play():a.pause()},
    destroy(){closed=true;effects.stop();observer.disconnect();video.pause();video.removeAttribute('src');video.load();credit?.remove();box.remove()}}
}

// The movie is the clock, including for seeking and changing playback speed.
function atmosphere(box, video) {
  const layer=document.createElement('canvas')
  layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  layer.setAttribute('aria-hidden','true')
  box.append(layer)
  const g=layer.getContext('2d')
  const {sin,cos,PI}=Math, turn=2*PI
  const random=i=>Math.abs(sin(i*5.931+71)*7382)%1
  let fall,flight,density,raf,width,height
  function oval(x,y,a,b,color,angle=0){
    g.fillStyle=color
    g.beginPath();g.ellipse(x,y,a,b,angle,0,turn);g.fill()
  }
  function insect(t,i){
    if(flight==='fireflies'){
      const power=.52+.46*sin(t*3+i)
      g.shadowColor='#ffac22';g.shadowBlur=16*power
      oval(0,0,8*power,8*power,'#ffc84541')
      oval(0,0,2,2,'#ffffba')
      return
    }
    if(flight==='swifts'){
      const wing=9*sin(9*t+i)*(.5+.5*cos(3*t))
      g.fillStyle='#13212e'
      g.beginPath()
      g.moveTo(-14,wing);g.quadraticCurveTo(-6,wing-5,0,-2)
      g.quadraticCurveTo(6,wing-5,14,wing)
      g.quadraticCurveTo(6,wing-2,0,3)
      g.quadraticCurveTo(-6,wing-2,-14,wing);g.fill()
      return
    }
    const dragon=flight==='dragonflies'
    const flap=.13+.87*Math.abs(sin(t*(dragon?39:14)+i*3))
    for(const side of [-1,1]){
      g.save();g.scale(flap*side,1)
      if(dragon){
        oval(10,-4,11,2,'#cbfefaeb',-.36)
        oval(9,1,9,1.8,'#8fdeebdd',.18)
      }else{
        oval(7,-4,9,5,'#301919',-.77);oval(5,4,5,5,'#361916')
        oval(6,-3,6,3.5,'#ffb327',-.77);oval(4,4,3.3,3.5,'#f87616')
        oval(11,-9,1,1,'ivory');oval(12,-6,.8,.8,'white')
      }
      g.restore()
    }
    oval(0,dragon?5:0,1.55,dragon?12:7,dragon?'#144650':'#271314')
  }
  function paint(){
    g.clearRect(0,0,width,height)
    const t=turn*video.currentTime/(video.duration||8)
    const amount=density*Math.min(1.6,Math.max(.53,width/1100))
    if(fall!=='off')for(let i=0;i<amount*(fall==='rain'?255:66);i++){
      const size=.4+random(i+22),rain=fall==='rain'
      const y=((random(i)+t/turn*(rain?5+i%3:1+i%2))%1)*(height+54)-27
      const x=random(i+71)*(width+100)-50+(rain?-y*.14+40:42*sin(t+i)+14*sin(t*3+3*i))
      if(rain){
        g.strokeStyle='#e2ecff66';g.lineWidth=size
        g.beginPath();g.moveTo(x,y);g.lineTo(x-size*3,y+size*20);g.stroke()
      }else if(fall==='snow')oval(x,y,2*size,2*size,'#fffefaec')
      else{
        const a=t*2+i*5,leaf=fall==='leaves'
        oval(x,y,5*size,size*(.4+2*Math.abs(cos(a))),leaf?(i%2?'#b83615dd':'#f79221df'):'#ffa7badd',a)
      }
    }
    if(flight!=='off')for(let i=0;i<Math.ceil(amount*(flight==='fireflies'?20:4));i++){
      const birds=flight==='swifts'
      const a=t+i*2.4
      g.save()
      g.translate(birds?((t/turn+i*.059+.21)%1)*(width+80)-40:
        width*(.48+.36*cos(a)+.091*sin(3*a)),height*((birds?.22:.49)+.17*sin(2*a+i)+.053*cos(t*5+i)))
      g.scale(.64+random(i)*.56,.64+random(i)*.56)
      g.rotate((birds?.12:.65)*sin(3*t+i))
      insect(t,i)
      g.restore()
    }
  }
  function sync(){
    cancelAnimationFrame(raf)
    if(layer.hidden)return
    paint()
    if(!video.paused)raf=requestAnimationFrame(sync)
  }
  function set(opts){
    fall=opts.fall;flight=opts.flight;density=+opts.density
    layer.hidden=(!density||fall==='off'&&flight==='off')
    sync()
  }
  const resize=new ResizeObserver(()=>{
    width=box.clientWidth;height=box.clientHeight
    const scale=Math.min(devicePixelRatio,2)
    layer.width=width*scale;layer.height=height*scale
    g.scale(scale,scale);sync()
  })
  resize.observe(box)
  video.onplaying=video.onpause=video.onseeked=sync
  return {set,stop(){resize.disconnect();video.onplaying=video.onpause=video.onseeked=null;cancelAnimationFrame(raf)}}
}


/** No DOM access until explicitly enabled. Mount the returned node in a positioned host. */
function createCredit({ showCredit = false } = {}) {
  if (showCredit !== true) return null
  const link = document.createElement('a')
  link.href = 'https://akshittiwari.cv'
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = 'Built with Pocket Worlds'
  link.style.cssText = 'position:absolute;right:8px;bottom:8px;z-index:2;padding:5px 8px;border-radius:6px;background:Canvas;color:CanvasText;font:12px/1.4 system-ui;text-decoration:underline;text-underline-offset:2px;pointer-events:auto'
  return link
}
