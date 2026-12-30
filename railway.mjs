/*! pocket-worlds v0.0.0 | MIT License | https://akshittiwari.cv */
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const fract=x=>x-Math.floor(x)
const noise=n=>fract(Math.sin(n*239.4+55)*3692)
const tree=(x,y,h,shade)=>`<g transform="translate(${x} ${y}) scale(${h/100})" fill="${shade}">
<rect x="-2" y="-75" width="4" height="78"/>
${many(7,i=>{
 const w=7+i*2.4
 const side=`M0 0 Q${w*.44} 14 ${w} 22 L${w*.63} 21 L${w*.88} 25 L${w*.27} 22 L0 24Z`
 return `<g transform="translate(0 ${-100+i*11})"><path d="${side}"/><path d="${side}" transform="scale(-1 1)"/><path fill="#152821" opacity=".14" d="${side}"/></g>`
})}</g>`
const forest=(level,hue,n,height)=>many(n,i=>{
 const x=i*1650/n-20
 return tree(x,level+Math.sin(i*.13)*12,height*(.35+noise(i+height)*.8),hue)
})
const hills=(y,h,color,seed)=>`<path fill="${color}" d="M-20 900 ${many(163,i=>'L'+(i*10-10)+' '+(y-h*(.3*Math.sin(i*.12+seed)+.17*Math.cos(i*.25+seed)+.38*Math.cos(i*.06+seed)+.12*noise(i))))}V900Z"/>`
const car=i=>`<g transform="translate(${i*310} 0)">
 <rect x="6" y="63" width="308" height="20" fill="#18231f"/>
 ${[44,72,233,261].map(x=>`<circle cx="${x}" cy="81" r="12" fill="#18221e"/><circle cx="${x}" cy="81" r="6" fill="#56574b"/>`).join('')}
 <rect x="2" y="3" width="303" height="75" rx="10" fill="#bc3726"/>
 <path d="M4 16H304V56H4Z" fill="#ffe3ab"/>
 <path d="M2 12Q4 0 14 0H295Q305 0 305 12Z" fill="#3a4740"/>
 <path d="M22 0V-5H99V0M194 0V-5H266V0" fill="#667164"/>
 ${many(10,j=>`<rect x="${10+j*29}" y="22" width="24" height="26" rx="3" fill="var(--window)" stroke="#624b35" stroke-width="2"/><path fill="#ffecbb" opacity=".3" d="M${12+j*29} 23h13l-13 18Z"/>${j%3?`<path d="M${14+j*29} 47q1-10 8-8q-4-9 2-9q7 1 3 10l3 7Z" fill="#333a32"/>`:''}`)}
 <path d="M34 76V17h36v59M237 76V17h34v59M52 17V76M255 17V76" fill="none" stroke="#5f3625" stroke-width="1.3"/>
 <path d="M4 62H303" stroke="#ffb04b" stroke-width="3"/><rect x="7" y="73" width="291" height="5" fill="#782e20"/>
 <circle cx="298" cy="58" r="4" fill="#ffed9c"/>
</g>`
const hut=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
<path fill="#a85a35" d="M0 0V-66L47-111L94-65V0Z"/><path fill="#733623" d="M94 0V-64H190V0Z"/>
${many(12,i=>`<path d="M${i*8} -55v55" stroke="#793921" stroke-width="2"/>`)}
<path fill="#293932" d="M-12-61L46-116H155L207-59H88L47-100L-2-53Z"/>
<path fill="#405147" d="M46-116H155L207-59H99Z"/>
<path d="M-8-56L47-108L94-58H207" stroke="#fac372" stroke-width="4" fill="none"/>
<path fill="#402d23" d="M0-56H190V-47H0Z"/><rect x="34" y="-48" width="25" height="48" fill="#33281c"/>
${[9,66,111,153].map(t=>`<rect x="${t}" y="-40" width="17" height="23" fill="#ffdc80"/><path d="M${t+8} -40v23m-8-12h17" stroke="#82432a" stroke-width="2"/>`).join('')}
<circle cx="47" cy="-78" r="11" fill="#fff2c9"/><path d="M47-85V-78L53-75" stroke="#362f21" stroke-width="2" fill="none"/>
</g>`
/** Render a railway scene inside a container.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function railway(container,{showCredit=false,period='gold',paused=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 const el=document.createElement('div')
 container.append(el)
 const credit = createCredit({ showCredit })
 if (credit) container.append(credit)
 const root=el.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 :host{display:block;width:100%;height:100%;overflow:hidden;--sky:#f8c885;--light:#fff2ce;--ridge:#ce9262;--hills:#9f7553;--trees:#5b6548;--front:#293f33;--window:#ffe490}
 :host([period="day"]){--sky:#b7d9cc;--light:#fff7da;--ridge:#9db3a1;--hills:#859e72;--trees:#587451;--front:#264939;--window:#45635c}
 :host([period="night"]){--sky:#122c32;--light:#93654b;--ridge:#64584a;--hills:#464838;--trees:#2a3b34;--front:#142825;--window:#ffd677}
 svg{display:block;width:100%;height:100%}stop{transition:stop-color .85s}path,rect{transition:fill .85s}
 #stars{opacity:0}:host([period="night"]) #stars{opacity:1}
 #sun{transition:transform .95s ease}:host([period="day"]) #sun{transform:translate(50px,-220px)}:host([period="night"]) #sun{transform:translate(-850px,-195px)}
 </style>
 <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A red local train passes a hillside station among evergreens">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".59" stop-color="var(--light)"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffeda2" stop-opacity=".85"/><stop offset="1" stop-color="#ffdf8e" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="1600" height="900" fill="url(#sky)"/>
 <g id="stars" fill="#ffe6aa">${many(105,i=>`<circle cx="${noise(i)*1600}" cy="${noise(i+9)*410}" r="${noise(i+5)*1.7}"/>`)}</g>
 <g id="sun"><circle cx="1190" cy="413" r="235" fill="url(#glow)"/><circle cx="1190" cy="413" r="81" fill="#fffae0"/></g>
 <g id="cloud" fill="#fff8d7" opacity=".48">${many(17,i=>`<ellipse cx="${noise(i)*1800-100}" cy="${325+noise(i+2)*159}" rx="${60+noise(i+5)*150}" ry="${2+noise(i)*6}"/>`)}</g>
 <g id="birds" stroke="#574731" fill="none" stroke-width="3">${many(5,i=>`<path transform="translate(${i*35} ${i%3*13}) scale(${.5+noise(i)*.5})" d="M-13-5Q-3-6 0 1Q5-7 14-6"/>`)}</g>
 ${hills(497,151,'var(--ridge)',.6)}
 ${hills(562,120,'var(--hills)',1.4)}
 ${forest(618,'var(--trees)',130,94)}
 ${hut(920,625,.65)}${hut(1170,600,.42)}
 ${forest(684,'var(--front)',116,92)}
 <path d="M0 664Q470 584 919 654T1600 598V900H0Z" fill="var(--trees)"/>
 ${tree(520,643,152,'var(--front)')}${tree(489,642,183,'var(--front)')}
 ${hut(555,638,1.13)}
 <g stroke="#4a3826" stroke-width="3">${many(6,i=>`<path d="M${i*320} 632v-164m-24 19h48" stroke-width="7"/><path d="M${i*320-20} 483q160 51 320 0" fill="none"/>`)}</g>
 <path fill="#8c6e48" d="M0 633H1600V760H0Z"/>
 <path d="M0 636H1600M0 655H1600" stroke="#252a22" stroke-width="6"/>
 <path d="M0 646H1600" stroke="#3f382a" stroke-width="15" stroke-dasharray="9 11"/>
 <g id="train">${many(3,car)}</g>
 <path d="M0 673H1600V900H0Z" fill="var(--front)"/>
 <path d="M0 666H1600V692H0Z" fill="#936a43"/><path d="M0 663H1600" stroke="#ffce7f" stroke-width="8"/>
 <path d="M0 698H1600" stroke="#593c29" stroke-width="14" stroke-dasharray="58 3"/>
 <g transform="translate(834 669)">
 <rect x="-30" y="-102" width="9" height="101" fill="#403123"/>
 <path d="M-51-107L3-72M-51-72L3-107" stroke="#fdb036" stroke-width="11"/>
 <rect x="-54" y="-70" width="61" height="27" rx="13" fill="#201e18"/>
 <circle id="signal" cx="-39" cy="-56" r="9" fill="#e44521"/><circle id="signal2" cx="-8" cy="-56" r="9" fill="#582519"/>
 <g id="gate"><path d="M0 0H143" stroke="#efce87" stroke-width="10"/><path d="M0 0H143" stroke="#af3c21" stroke-width="10" stroke-dasharray="16 16"/></g></g>
 <g id="guest"><path d="M-7 -21v22m14-21v20" stroke="#251e18" stroke-width="6"/><path fill="#df482a" d="M-13-11L-7-45H8L15-11Z"/><circle cy="-49" r="11" fill="#f5b06c"/><path d="M-13-49Q-15-69 10-59L16-50Z" fill="#30291c"/><path d="M-14-51h33" stroke="#ec9825" stroke-width="5"/><circle cx="6" cy="-49" r="1.7"/><rect x="-19" y="-39" width="13" height="22" rx="5" fill="#cf8e32"/></g>
 ${[45,150,323,1285,1400,1550].map((x,i)=>tree(x,795,270+noise(i)*216,'var(--front)')).join('')}
 <path d="M0 678Q310 782 730 735T1600 672V900H0Z" fill="#172e26"/>
 ${many(420,i=>`<path d="M${noise(i)*1600} ${737+noise(i+7)*135}l${noise(i+4)*27-14} -${noise(i+9)*42}l-3 35Z" fill="${i%3?'#38523a':'#67713d'}"/>`)}
 ${many(172,i=>`<circle cx="${noise(i)*1600}" cy="${720+noise(i+4)*73}" r="${1+noise(i+5)*3}" fill="${i%3?'#efad37':'#ffe3a3'}"/>`)}
 </svg>`
 const find=name=>root.getElementById(name)
 const parts=['train','birds','cloud','guest','gate','signal','signal2'].map(find)
 let time=4.35,prev=0,frame
 function render(){
  const [train,birds,cloud,guest,gate,a,b]=parts
  const phase=time%24
  train.setAttribute('transform',`translate(${-950+Math.min(1,phase/10)*2580} 551)`)
  birds.setAttribute('transform',`translate(${(time*26+125)%1850-150} ${291+Math.sin(time*.65)*29})`)
  cloud.setAttribute('transform','translate('+Math.sin(time*.07)*80+' 0)')
  guest.setAttribute('transform',`translate(${707+Math.sin(time*.35)*47} ${673-Math.abs(Math.sin(time*4))*3}) scale(${Math.cos(time*.35)>0?1:-1} 1)`)
  gate.setAttribute('transform','translate(-25 -28) rotate('+(-84*Math.min(1,Math.max(0,Math.min(phase-9,23-phase))))+')')
  const flash=phase<=10||phase>=22
  a.setAttribute('fill',flash&&phase%1<.5?'#ff5126':'#63301c')
  b.setAttribute('fill',flash&&phase%1>=.5?'#ff5126':'#63301c')
 }
 function tick(now){
  if(prev)time+=Math.min(.1,(now-prev)/1000)
  prev=now;render();frame=requestAnimationFrame(tick)
 }
 function play(on){cancelAnimationFrame(frame);prev=0;paused=!on;if(on)frame=requestAnimationFrame(tick)}
 el.setAttribute('period',period);render();play(!paused)
 return {play,get paused(){return paused},get seconds(){return time%24},timeOfDay(value){el.setAttribute('period',value)},seek(seconds){time=seconds;render()},destroy(){play(false);credit?.remove();el.remove()}}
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
