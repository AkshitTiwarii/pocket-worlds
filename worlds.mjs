// Pocket Worlds | canvas scenes in a 460-unit design space
const {sin,cos,PI,sqrt,abs,floor,exp,min,max,pow,hypot}=Math, tau=PI*2
const frac=x=>x-floor(x)
const hash=x=>frac(sin(x*73.156+29)*13713.73)
const mix=(a,b,k)=>a+(b-a)*k
function noise(x,y=0){
 const i=floor(x)+floor(y)*457
 let u=frac(x),v=frac(y)
 u*=u*(3-2*u);v*=v*(3-2*v)
 return mix(mix(hash(i),hash(i+1),u),mix(hash(i+457),hash(i+458),u),v)
}
export const scenes=['coast','timber','shoal','prairie','metro','orbit','relief','abyss','mesa','signal','embers']
export function world(host,{scene='coast',seed=7,speed=1,hue=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 if(!scenes.includes(scene))throw Error('Unknown scene')
 const view=document.createElement('canvas'),h=460
 view.style.cssText='display:block;width:100%;height:100%;pointer-events:auto'
 view.setAttribute('aria-hidden','true')
 host.append(view)
 let w,scale,c,base,draw,t=0,last=0,id,visible=false,x=-900,y=-900
 function canvas(){
  const el=document.createElement('canvas')
  el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale)
  const ctx=el.getContext('2d');ctx.scale(scale,scale);return ctx
 }
 function rect(a,b,d,e,color){c.fillStyle=color;c.fillRect(a,b,d,e)}
 function oval(a,b,r,color,s=r,angle=0){
  c.beginPath();c.ellipse(a,b,r,s,angle,0,tau);c.fillStyle=color;c.fill()
 }
 function path(points,color,width=0){
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
  else{c.fillStyle=color;c.fill()}
 }
 function sky(...colors){
  const g=c.createLinearGradient(0,0,0,h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  rect(0,0,w,h,g)
 }
 function glow(a,b,r,color){
  const g=c.createRadialGradient(a,b,0,a,b,r)
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
  rect(a-r,b-r,2*r,2*r,g)
 }
 function ridge(level,amp,color,freq=130){
  const p=[0,h]
  for(let i=0;i<=w+2;i+=2)p.push(i,level-amp*(noise(i/freq,level)+.35*noise(i/27,level)+.13*noise(i/8)+hash(i)*.06))
  path([...p,w,h],color)
 }
 function pine(a,b,r,color){
  rect(a-r*.012,b-r,r*.024,r,color)
  for(let i=1;i<48;i++){
   const l=i/48*r,k=l*(.09+.13*hash(i+a))
   path([a,b-r+l-r*.12,a+k,b-r+l,a,b-r+l*.96,a-k,b-r+l+r*.024],color)
  }
 }
 function birds(a,b,n){
  for(let i=0;i<n;i++){
   const u=a+i*22,v=b+17*sin(i*2)+7*sin(t+i),d=sin(8*t+i)*5
   path([u-7,v-d,u-3,v-d*.7-1,u,v,u+3,v-d*.7-1,u+7,v-d],'#302328',1.25)
  }
 }
 function coast(R){
  const sun=w*(.55+.17*R()),line=267,L=w*.235
  sky('#534958','#dc7960','#ffba66','#ffe695','#fff6cd','#df8770','#573937','#221925')
  glow(sun,226,380,'#ffcb3bc4');glow(sun,221,147,'#fff5ad')
  const layer=document.createElement('canvas')
  layer.width=Math.ceil(w);layer.height=line
  const ctx=layer.getContext('2d'),cloud=ctx.createImageData(layer.width,line)
  for(let j=0;j<line;j++)for(let i=0;i<w;i++){
   let m=0,k=1
   for(let z=0;z<6;z++,k*=2)m+=noise((i+seed*75)*k/190,(j+.04*i)*k/55)/k
   const p=(j*layer.width+i)*4,d=max(0,min(1,(m-.94)*3)),f=j/line
   cloud.data[p]=255-198*d*(1-f);cloud.data[p+1]=165-110*d;cloud.data[p+2]=95-22*d
   cloud.data[p+3]=max(0,(m-.76)*400)*(1-f*f)*min(1,hypot(i-sun,j-219)/145)
  }
  ctx.putImageData(cloud,0,0);c.drawImage(layer,0,0)
  oval(sun,218,32,'#ffffe5');glow(sun,218,91,'#ffffbc92')
  for(let n=0;n<4;n++){
   const p=[0,line]
   for(let i=0;i<=w+1;i++)p.push(i,line-max(0,abs(i/w-.58)*2.3-.25-n*.09)*(55+noise(i/90,n)*96+noise(i/19)*21+hash(i)*7))
   path([...p,w,line],['#bb605658','#9a464488','#66383dd9','#362535'][n])
  }
  const ink='#201c27'
  for(let i=0;i<L;i+=2+R()*6)pine(i,250,8+R()*44+(1-i/L)*92,ink)
  path([0,193,L-36,216,L+24,217,L+60,243,L+105,263,L+107,269,0,269],ink)
  for(let i=0;i<220;i++){let a=R()*115;oval(L+a-10,218+a*.45,R()*9,ink)}
  rect(L-35,199,34,20,'#733733');path([L-43,200,L-20,186,L,200],ink)
  for(let i=0;i<3;i++)rect(L-31+i*9,205,4,6,'#ffcf67')
  path([L-13,219,L-7,128,L+7,128,L+14,219],'#773f3e')
  path([L+1,216,L+4,128,L+7,128,L+14,218],'#ffe1a1')
  for(let i=0;i<3;i++){rect(L-3,143+24*i,3,7,ink);rect(L-15,121+i*4,30,1.5,ink)}
  for(let i=-15;i<=15;i+=5)rect(L+i,121,1,9,ink)
  rect(L-9,108,18,20,ink);rect(L-6,111,12,12,'#ffc354')
  path([L-13,109,L,98,L+13,109],ink);rect(L,91,1.4,14,ink)
  const mirror=c.canvas
  const glints=Array.from({length:680},(_,i)=>[hash(i+55),hash(i+91)-.5,i])
  return ()=>{
   rect(0,line,w,193,'#322536')
   for(let j=0;j<193;j++){
    const f=j/193,q=t*2+j*3,wave=sin(q)*sin(.23*j-t)
    const shift=wave*(5+43*f)
    c.drawImage(mirror,0,(line-2-j*1.22-wave*(2+19*f))*scale,mirror.width,scale*1.7,-55+shift,line+j,w+110,1.6)
   }
   const shade=c.createLinearGradient(0,line,0,h)
   shade.addColorStop(0,'#ce664046');shade.addColorStop(1,'#20172aed')
   rect(0,line,w,193,shade)
   for(let i=0;i<w*2;i++){
    const f=hash(i),a=hash(i+4)*w,b=line+193*f+sin(i+t*2)*f*2
    const v=sin(i*44+t*3+sin(t+i)),lit=abs(a-sun)<(25+88*f)*(.56+.47*v)
    rect(a,b,(4+v*3)*(1+f*3),.6+f,lit?'#ffec9dcd':v>.6?'#ffc77845':'#351e294a')
   }
   for(const [f,m,i] of glints){
    const power=sin(i+t*(1+hash(i)*3))
    if(power>.31){
     c.globalAlpha=(power-.31)*(1-f)
     rect(sun+m*(53+148*f)+4*sin(i+t*2),line+f*193,2+power*10,.8+f,'#fffddc')
    }
   }
   c.globalAlpha=1
   glow(L,116,31+10*cos(t*2),'#ffb238bf');oval(L,116,3,'#fffdd7')
   birds(frac(t*.026+.39)*(w+220)-180,89+sin(t*.4)*22,6)
   if(y>line)for(let i=0;i<4;i++){
    const r=frac(t*.56+i*.25)
    c.globalAlpha=1-r;c.beginPath();c.ellipse(x,y,r*85,r*17,0,0,tau);c.strokeStyle='#ffe9b6';c.lineWidth=1;c.stroke();c.globalAlpha=1
   }
  }
 }
 function timber(R){
  sky('#111d21','#618d7d','#ffeeb4','#46665b')
  const moon=w*(.28+.32*R())
  oval(moon,160,95,'#fffcca')
  for(let i=0;i<300;i++)oval(R()*w,R()*160,R()*1.6,'#fffad9')
  for(let j=0;j<4;j++){
   const col=['#739784','#486a60','#283e40','#101a22'][j]
   ridge(245+j*68,113,col)
   for(let i=0;i<w;i+=5)pine(i,211+j*72-40*sin(i/138+j),22+R()*(27+j*9),col)
  }
  for(let i=0;i<29;i++)pine(R()**3*w*(i%2?.23:-.23)+(i%2?0:w),460,100+R()*322,'#07191b')
  const a=w*.62
  rect(a-55,333,110,65,'#102429');rect(a+24,292,11,58,'#102429')
  path([a-72,339,a,278,a+72,339],'#071719')
  for(let i=-1;i<2;i++)rect(a+i*32-9,349,18,24,'#ffffcd')
  ridge(471,78,'#071719')
  const img=c.getImageData(0,0,c.canvas.width,c.canvas.height),d=img.data
  for(let j=0;j<img.height;j+=3)for(let i=0;i<img.width;i+=3){
   const p=(j*img.width+i)*4
   const v=d[p+1]/255+([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][j/3%4*4+i/3%4]-8)/47
   rect(i/scale,j/scale,3.1/scale,3.1/scale,['#091a1c','#294944','#66917b','#b6ce92','#fff5bd'][min(4,max(0,floor(v*4.6)))])
  }
  return ()=>{
   glow(a,359,77+6*sin(7*t),'#ffcd595a')
   for(let i=0;i<110;i++){
    let u=hash(i)*w+sin(t+i)*17,v=423-hash(i+3)*190+cos(i+t*.7)*15
    if(sin(i+t*2)>.3||hypot(u-x,v-y)<85)rect(u,v,3,3,'#fbff94')
   }
   for(let i=0;i<28;i++)rect(a+28+sin(i+t)*6-i,290-frac(t*.18+i/28)*82,5,5,'#dddcb957')
  }
 }
 function shoal(R){
  rect(0,0,w,h,'#171613')
  const fish=Array.from({length:Math.ceil(w/19)},(_,i)=>({u:R()*w,v:R()*h,a:R()*6,s:.5+R()}))
  for(const f of fish)f.a=sin(f.a)*.24
  const glyphs=['   .:o.  /','<°)))><','>=={•>','~:><(((°>']
  let before=0
  return ()=>{
   let dt=min(.06,t-before);before=t
   c.font='12px monospace'
   for(let j=0;j<h;j+=14)for(let i=0;i<w;i+=10){
    const k=sin(i*.012+t+sin(j*.031))+cos(j*.04+i*.005-t*.7)
    c.fillStyle=k>1.56?'#867a60':'#473d32';c.fillText(k>1.78?'≈':k>1?'~':'·',i,j)
   }
   fish.forEach((f,i)=>{
    const a=f.u-x,b=f.v-y,r=hypot(a,b)
    const heading=r<139?Math.atan2(b,a):.47*sin(f.u/230+t*.8)+.27*cos(f.v/70+t*.5)+sin(i)*.17
    f.a+=sin(heading-f.a)*dt*(r<139?8:3)
    f.u+=cos(f.a)*dt*(r<139?174:49)*f.s
    f.v+=sin(f.a)*dt*63*f.s
    if(f.u<-95)f.u=w+88
    if(f.u>w+90)f.u=-90
    if(f.v<-15)f.v=h+13
    if(f.v>h+15)f.v=-13
    c.save();c.translate(f.u,f.v);c.rotate(f.a);c.scale(f.s,f.s)
    c.fillStyle=i%5?'#ffedc8':'#ff6636';c.font='bold 15px monospace'
    c.fillText(glyphs[1+i%3],-38,0);c.fillText(sin(t*8+i)>0?'/':'\\',-47,1);c.restore()
   })
  }
 }
 function prairie(R){
  sky('#f3dfad','#fff6db','#efbe61','#48502b')
  oval(w*.7,166,92,'#fff9db')
  ridge(338,87,'#c3ad60');ridge(395,100,'#7b843e');ridge(454,115,'#34482a')
  const flowers=Array.from({length:floor(w*.56)},(_,i)=>({a:R()*w,b:295+170*R(),l:R()*215+39,r:R()*10+4,col:['#ffab0a','#f04a19','#fff4cc','#ed6014'][i%4],i})).sort((a,b)=>a.b-b.b)
  return ()=>{
   birds(frac(.23+t*.03)*(w+200)-150,70,5)
   for(const {a,b,l,r,col,i} of flowers){
    const k=a-x,m=b-l-y
    const bend=(sin(t*2+a*.018)+.47*sin(t*3+i))*l*.09+k*exp(-(k*k+m*m)/9300)
    const u=a+bend,v=b-l+bend*bend/l*.55
    c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a,b-l*.68,u,v);c.lineWidth=r*.15;c.strokeStyle=i%2?'#344324':'#758238';c.stroke()
    oval(a+bend*.22+7,b-l*.48,r*1.65,'#566c28',r*.33,-.61)
    for(let j=0;j<7;j++){
     const ang=j*tau/7+bend*.01
     oval(u+cos(ang)*r*.77,v+sin(ang)*r*.63,r*.85,col,r*.44,ang)
    }
    oval(u,v,r*.46,i%3?'#522812':'#f3a20d')
   }
  }
 }
 function metro(R){
  sky('#18171c','#a44131','#ffa849','#3c1c20')
  oval(w*.72,190,103,'#ffdd74')
  for(let j=0;j<4;j++){
   for(let a=-6;a<w;){
    const z=floor(R()*7+3)*9,b=floor(80+j*85+R()*129)
    const col=['#8a3934','#57292a','#301e25','#16151b'][j]
    rect(a,b,z,h,col);rect(a+7,b-11,15,12,col);rect(a+12,b-44,2,44,col)
    rect(a+12,b-46,2,2,'#ff753b')
    for(let i=a+4;i<a+z-5;i+=9)for(let k=b+8;k<h;k+=11)if(R()>.58)rect(i,k,4,6,R()>.67?'#ffb452':'#dd6336')
    a+=z+3
   }
  }
  rect(0,369,w,10,'#12141a')
  for(let i=0;i<w;i+=99)rect(i,379,9,81,'#12141a')
  return ()=>{
   const pos=frac(t*.088+.55)*(w+520)-510
   for(let j=0;j<5;j++){
    const a=pos+j*101
    rect(a,338,99,30,'#16161c');rect(a,360,99,3,'#e34827')
    for(let i=0;i<8;i++)rect(a+4+i*12,342,8,12,'#ffd685')
   }
   glow(pos+502,351,26,'#fff9c5')
   for(let i=0;i<w*.65;i++){
    const v=frac(t*(.75+hash(i))+hash(i+31))*490,u=hash(i)*w
    path([u,v,u-4-(x<0?0:(x/w-.5)*18),v+15],'#fff9cb50',1)
   }
  }
 }
 function orbit(R){
  rect(0,0,w,h,'#100f0f')
  for(let i=0;i<w;i++)oval(R()*w,R()*h,R(), '#eddcca80')
  const a=w*(.36+.27*R())
  const planet=document.createElement('canvas')
  planet.width=planet.height=536
  const ctx=planet.getContext('2d'),img=ctx.createImageData(536,536)
  for(let j=0;j<536;j++)for(let i=0;i<536;i++){
   const u=i/268-1,v=j/268-1,z=sqrt(1-u*u-v*v)
   if(!z)continue
   const k=(j*536+i)*4,lat=v*21+z*2+noise(u*4+seed,v*11)*1.6+noise(u*15,v*15)*.34
   const cloud=noise(u,lat)+noise(u*3,lat*4)*.45+noise(u*33,lat*12)*.21
   const light=pow(max(0,.63*z-.58*u-.63*v),.72),rim=pow(1-z,4)
   img.data[k]=24+light*(139+cloud*109)+rim*145
   img.data[k+1]=13+light*(26+cloud*108)+rim*41
   img.data[k+2]=14+light*cloud*62+rim*24
   img.data[k+3]=255
  }
  ctx.putImageData(img,0,0)
  glow(a,225,263,'#da3b1140')
  return ()=>{
   c.save();c.translate(a,230);c.rotate(-.24+.095*sin(t*.35))
   for(let side=0;side<2;side++){
    if(side)c.drawImage(planet,-134,-134,268,268)
    for(let r=152;r<min(675,w*.72+100);r+=1.45){
     if(abs(r-216)<7||abs(r-347)<11||abs(r-270)<2)continue
     c.globalAlpha=(.23+hash(r)*.63)*min(1,410/r)*(.81+.19*sin(r*.083))
     c.strokeStyle=r<207?'#fff4cc':r<342?'#ffb260':'#d77544'
     c.lineWidth=1.25;c.beginPath()
     c.ellipse(0,0,r,r*.31,0,side?0:PI,side?PI:tau)
     c.stroke()
    }
    c.globalAlpha=1
    for(let i=0;i<1800;i++){
     const r=155+hash(i)*min(540,w*.65),angle=i+t*1220/pow(r,1.5)
     const u=r*cos(angle),v=r*sin(angle)*.31+hash(i+41)*8
     if((side===0)===(v<0)&&abs(r-216)>6&&abs(r-347)>10){
      const d=hypot(u+a-x,v+230-y)
      oval(u,v+sin(t*5+i)*max(0,50-d*.7),hash(i+18)*1.8,i%3?'#ffdb9bbe':'#f5673288')
     }
    }
   }
   c.restore()
  }
 }
 function relief(R){
  rect(0,0,w,h,'#f4ebd3')
  const k=R()*6
  return ()=>{
   for(let j=-70;j<580;j+=6){
    const p=[]
    for(let i=-1;i<w+6;i+=4){
     let d=hypot(i-x,j-y)
     let z=sin(i*.008+t*.6+k+cos(j*.018))*42+27*cos(i*.015-j*.021-t*.5)+88*cos(j*.011+i*.003)
     p.push(i,j+z*.84-95*exp(-d*d/15500))
    }
    path([...p,w,620,-1,620],'#f4ebd3');path(p,j%30===0?'#dd431c':'#22271f',1.25)
   }
  }
 }
 function abyss(R){
  sky('#10564f','#052a2b','#061615','#051112')
  for(let i=0;i<1300;i++)oval(R()*w,R()*h,R()*1.2,'#75ffdb55')
  const jellies=Array.from({length:max(5,floor(w/100))},()=>[R()*w,R(),R()*.85+.42])
  return ()=>{
   for(const [a,b,s] of jellies){
    const u=a+sin(t+b*33)*22,v=frac(b-.043*t*s)*690-155
    c.save();c.translate(u+(x-u)*.23*exp(-hypot(u-x,v-y)/170),v);c.scale(s,s)
    const pulse=sin(t*3+a),r=48+pulse*6
    glow(0,0,107,'#71ffe575')
    for(let i=-6;i<=6;i++){
     const p=[]
     for(let j=0;j<134+38*cos(i);j+=4)p.push(i*6+sin(i+j*.07-t*3)*j*.11+sin(t+j*.028)*j*.13,j)
     path(p,i%2?'#66ecd882':'#b3ffeeac',i%2?2:.9)
    }
    for(let i=0;i<7;i++){
     c.beginPath();c.ellipse(0,0,r-i*6,44-pulse*6,0,PI,tau)
     c.fillStyle='#61ffca20';c.fill();c.strokeStyle='#cdfff38a';c.lineWidth=1.4;c.stroke()
    }
    oval(0,0,r,'#abffec9a',7);c.restore()
   }
  }
 }
 function mesa(R){
  sky('#f68958','#ffdf92','#ffbe6b','#e0673a')
  oval(w*.34,168,109,'#fff5c4')
  for(let j=0;j<5;j++){
   const p=[]
   for(let i=0;i<w+2;i+=2)p.push(i,246+j*56+sin(i*.009+j*5)*38+sin(i*.003+j)*29)
   path([...p,w,h,0,h],['#f9a04d','#eb6934','#ba4024','#7d2920','#431e20'][j])
  }
  const balloons=Array.from({length:6},(_,i)=>[(i+R()*.46)/6,R()*165+70,.38+i*.14])
  return ()=>{
   for(const [a,b,s] of balloons){
    const u=frac(a+t*.015)*(w+180)-90
    c.save();c.translate(u,b+sin(t+a*18)*14+(y>0?(y-230)*.16:0));c.scale(s,s);c.rotate(.12*sin(t+a*13))
    path([-18,39,-9,85,9,85,18,39],'#692e22',1.4);rect(-10,80,20,13,'#592419')
    for(let i=0;i<5;i++){
     const r=79-i*17
     c.beginPath();c.moveTo(-10,59);c.bezierCurveTo(-r,7,-r,-65,0,-65);c.bezierCurveTo(r,-65,r,7,10,59)
     c.fillStyle=i%2?'#ffebae':'#da401b';c.fill()
    }
    rect(-12,55,24,6,'#993319');c.restore()
   }
  }
 }
 function signal(R){
  rect(0,0,w,h,'#121411')
  for(let i=0;i<w;i+=28)for(let j=0;j<h;j+=28)rect(i,j,2,2,'#36352b')
  const f=R()*.024+.017
  return ()=>{
   for(let i=0;i<w;i+=6){
    const volume=abs(sin(i*f+t)*cos(i*.007-t*1.4))*.76+.12+.27*exp(-abs(i-x)/120)
    const n=volume*(150+26*cos(i*.15+t*4))
    for(let j=0;j<n;j+=6){
     const col=j<65?'#caf69d':j<104?'#ffdb63':'#ff5e26'
     rect(i,230-j,4,4,col);rect(i,230+j,4,4,col)
    }
    rect(i,216-n,4,2,'#fff6db')
   }
  }
 }
 function embers(R){
  sky('#1c1412','#431e18','#9c3219','#ff7321')
  ridge(485,67,'#200f0b')
  const sparks=Array.from({length:floor(w*1.5)},()=>[R()*w,R(),R()*2+.35])
  return ()=>{
   for(const [a,k,s] of sparks){
    const age=frac(t*.135*s+k),v=468-age*490
    let u=a+sin(age*6+sin(t+k*11))*50+sin(k*51+t*2)*24
    u+=(u-x)*2*exp(-hypot(u-x,v-y)/70)
    c.globalAlpha=1-age
    if(s>1.98)glow(u,v,21,'#ff6c2899')
    oval(u,v,s*.7,s>1.86?'#ffeca0':'#ff9134',s*2,sin(t+k*22))
   }
   c.globalAlpha=1
  }
 }
 function resize(){
  const {width,height}=host.getBoundingClientRect()
  if(!width||!height)return
  w=width*h/height;scale=min(devicePixelRatio*height/h,3840/w,2.5)
  c=canvas();base=c.canvas
  let n=Number(seed)*139
  draw=({coast,timber,shoal,prairie,metro,orbit,relief,abyss,mesa,signal,embers})[scene](()=>hash(++n))
  view.width=base.width;view.height=base.height;c=view.getContext('2d');c.scale(scale,scale)
  paint()
 }
 function paint(){
  if(!draw)return
  c.drawImage(base,0,0,base.width/scale,base.height/scale);draw()
 }
 function frame(now){
  if(!last||now-last>=1000/32){
   if(last)t+=min(.09,(now-last)/1000)*speed
   last=now;paint()
  }
  id=requestAnimationFrame(frame)
 }
 function sync(){
  cancelAnimationFrame(id);last=0
  if(visible&&!paused&&!document.hidden)id=requestAnimationFrame(frame)
 }
 function pointer(e){
  const r=view.getBoundingClientRect()
  x=(e.clientX-r.left)*w/r.width;y=(e.clientY-r.top)*h/r.height
 }
 function clear(){x=y=-900}
 view.onpointermove=view.onpointerdown=pointer
 view.onpointerleave=view.onpointercancel=clear
 view.onpointerup=e=>{if(e.pointerType==='touch')setTimeout(()=>{if(view.isConnected)clear()},1300)}
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 const ro=new ResizeObserver(resize)
 io.observe(host);ro.observe(host);document.addEventListener('visibilitychange',sync)
 function tint(value){view.style.filter=value?'hue-rotate('+Number(value)+'deg)':''}
 tint(hue)
 return {play(on){paused=!on;sync()},get paused(){return paused},tint,
  pace(value){speed=Number(value)},remix(value){seed=Number(value);resize()},
  destroy(){io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',sync);cancelAnimationFrame(id);view.remove()}
 }
}

