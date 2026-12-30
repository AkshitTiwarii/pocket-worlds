/*! pocket-worlds v0.0.0 | MIT License | https://akshittiwari.cv */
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
export const scenes=['coast','timber','shoal','prairie','metro','orbit','relief','abyss','mesa','signal','embers','aurora','tempest','tideline','eclipse','falls','rally','pagoda','mills','regatta','chalet','airshow','viaduct','fair','record','keys','billiards','pendula','rope','mercury','wax','fabric','sand','prism','grove','wings','pond','silk','seeds','cavern','cranes','terminal','knot','orrery','arcade','press','chart','glass','festival','signature','atlas','hollow','postcard','lanterns','ribbon','blueprint','supper','beacon','saturn','dunes','luna','contour']
/** Mount an interactive scene in a sized host element.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function world(host,{showCredit=false,scene='coast',text='Akshit',seed=7,speed=1,hue=0,train=true,boat=true,wildlife=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 if(!scenes.includes(scene))throw Error('Unknown scene')
 text=String(text).trim().slice(0,36)||'Akshit'
 const view=document.createElement('canvas'),h=460
 view.style.cssText='display:block;width:100%;height:100%;pointer-events:auto'
 view.setAttribute('aria-hidden','true')
 host.append(view)
 const credit = createCredit({ showCredit })
 if (credit) host.append(credit)
 let w,scale,c,slow=0,ratio=1,base,draw,t=0,last=0,id,visible=false,x=-900,y=-900,dt=0,tap=0,breeze=0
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

   c.font='12px monospace'
   for(let j=0;j<h;j+=14)for(let i=0;i<w;i+=10){
    const k=sin(i*.012+t+sin(j*.031))+cos(j*.04+i*.005-t*.7)
    c.fillStyle=k>1.56?'#867a60':'#473d32';c.fillText(k>1.78?'≈':k>1?'~':'·',i,j)
   }
  return ()=>{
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
  const petals=new Path2D()
  for(let j=0;j<6;j++){
   const a=j*tau/6
   petals.moveTo(cos(a)*1.62,sin(a)*1.62)
   petals.ellipse(cos(a)*.77,sin(a)*.77,.85,.44,a,0,tau)
  }
  const flowers=Array.from({length:floor(w*.29)},(_,i)=>({a:R()*w,b:295+170*R(),l:R()*215+39,r:R()*10+4,col:['#ffab0a','#f04a19','#fff4cc','#ed6014'][i%4],i})).sort((a,b)=>a.b-b.b)
  return ()=>{
   birds(frac(.23+t*.03)*(w+200)-150,70,5)
   for(const {a,b,l,r,col,i} of flowers){
    const k=a-x,m=b-l-y
    const bend=(sin(t*2+a*.018)+.47*sin(t*3+i))*l*.09+k*exp(-(k*k+m*m)/9300)
    const u=a+bend,v=b-l+bend*bend/l*.55
    c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a,b-l*.68,u,v);c.lineWidth=r*.15;c.strokeStyle=i%2?'#344324':'#758238';c.stroke()
    oval(a+bend*.22+7,b-l*.48,r*1.65,'#566c28',r*.33,-.61)
    c.save();c.translate(u,v);c.rotate(bend*.01);c.scale(r,r)
    c.fillStyle=col;c.fill(petals);c.restore()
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
  // Bake both halves separately so the planet still occludes the far side.
  const rings=[0,1].map(side=>{
   const main=c,layer=document.createElement('canvas')
   layer.width=Math.ceil(1360*scale);layer.height=Math.ceil(434*scale)
   c=layer.getContext('2d');c.scale(layer.width/1360,layer.height/434);c.translate(680,217)
    for(let r=152;r<min(675,w*.72+100);r+=1.45){
     if(abs(r-216)<7||abs(r-347)<11||abs(r-270)<2)continue
     c.globalAlpha=(.23+hash(r)*.63)*min(1,410/r)*(.81+.19*sin(r*.083))
     c.strokeStyle=r<207?'#fff4cc':r<342?'#ffb260':'#d77544'
     c.lineWidth=1.25;c.beginPath()
     c.ellipse(0,0,r,r*.31,0,side?0:PI,side?PI:tau)
     c.stroke()
    }
    c.globalAlpha=1
   c=main
   return layer
  })
  glow(a,225,263,'#da3b1140')
  return ()=>{
   c.save();c.translate(a,230);c.rotate(-.24+.095*sin(t*.35))
   for(let side=0;side<2;side++){
    if(side)c.drawImage(planet,-134,-134,268,268)
    c.drawImage(rings[side],-680,-217,1360,434)
    for(let i=0;i<1040;i++){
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
   for(let j=-70;j<580;j+=8){
    const p=[]
    for(let i=-1;i<w+10;i+=8){
     let d=hypot(i-x,j-y)
     let z=sin(i*.008+t*.6+k+cos(j*.018))*42+27*cos(i*.015-j*.021-t*.5)+88*cos(j*.011+i*.003)
     p.push(i,j+z*.84-95*exp(-d*d/15500))
    }
    path(p,j%40===2?'#dd431c':'#22271f',1.25)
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
  // Shared drawing primitives and motion inputs
 const series=(n,f)=>Array.from({length:Math.ceil(n)},(_,i)=>f(i))
 const unit=v=>max(0,min(1,v))
 const near=(u,v,r)=>exp(-((u-x)**2+(v-y)**2)/(r*r))
 const focus=()=>x<0?.5:x/w
 const wind=()=>breeze
 function local(a,b,angle,size,fn){
  c.save();c.translate(a,b);c.rotate(angle);c.scale(size,size);fn();c.restore()
 }
 function poly(n,fn,col,width=0){
  const p=[]
  for(let i=0;i<n;i++)p.push(...fn(i))
  path(p,col,width)
 }
 function rim(a,b,r,col,width=1,s=r){
  c.beginPath();c.ellipse(a,b,r,s,0,0,tau);c.lineWidth=width;c.strokeStyle=col;c.stroke()
 }
 function stars(R,count=w*.65){
  for(let i=0;i<count;i++)oval(R()*w,R()*460,R()**4*1.6+.25,'#fffad9b0')
 }
 function grain(R,n=w*16){
  for(let i=0;i<n;i++)rect(R()*w,R()*460,1,1,i%2?'#ffffff24':'#10050021')
 }
 function sphere(a,b,r,...colors){
  const g=c.createRadialGradient(a-r*.35,b-r*.49,0,a,b,r)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  oval(a,b,r,g)
 }
 function aurora(R){
  sky('#060919','#0c2a39','#20736e','#ffa48c')
  stars(R);ridge(393,109,'#173946');ridge(449,115,'#071922')
  for(let i=0;i<w;i+=6)pine(i,456,20+R()*65,'#051114')
  const phase=R()*5
  const curtain=document.createElement('canvas')
  curtain.width=Math.ceil(w*.56);curtain.height=190
  const ctx=curtain.getContext('2d');ctx.scale(.56,.56)
  return ()=>{
   const main=c;c=ctx;c.clearRect(0,0,w+2,340)
   c.save();c.globalCompositeOperation='lighter'
   for(let j=0;j<2;j++){
    const g=c.createLinearGradient(0,0,0,-205)
    g.addColorStop(0,'#54ffb200');g.addColorStop(.12,j?'#24ffad':'#7bc0ee');g.addColorStop(.46,'#24bb9150');g.addColorStop(1,'#ff80dc00')
    for(let i=-30;i<w+30;i+=3){
     const u=i*.009+phase+j*3,q=sin(u*.38+t*.39)+.32*cos(u*1.4+t*.6)
     const v=176+j*30+62*q+sin(u*3+q*6)*15+(y-200)*near(i,200,160)*.48
     c.save();c.translate(i,v);c.transform(1,0,.17*sin(t*.4+j),1,0,0)
     c.globalAlpha=(.15+.78*noise(i/80,t*.5+j))*(.43+.47*hash(i+j))
     rect(0,-205,3.6,205,g);c.restore()
    }
   }
   c.restore();c=main;c.save();c.globalCompositeOperation='lighter'
   c.drawImage(curtain,0,0,w,340);c.restore()
  }
 }
 function tempest(R){
  sky('#141923','#4f555e','#dba08b','#301c24')
  for(let j=0;j<4;j++)for(let i=0;i<85;i++){
   const a=R()*w,b=R()*70+136-j*57,r=R()*80+60
   const g=c.createRadialGradient(a,b,0,a,b,r)
   g.addColorStop(0,['#6c6264','#413e4a','#262733','#121521'][j]);g.addColorStop(1,'#19182000')
   oval(a,b,r,g)
  }
  ridge(380,96,'#402f37');ridge(435,76,'#171922');grain(R)
  function bolt(u,v,r,n,k){
   const p=[u,v]
   for(let i=1;i<=n;i++){
    u+=r*(hash(i+k)-.5)*1.5;v+=r*.62
    p.push(u,v)
    if(n>19&&i%9===0)bolt(u,v,r*.85,13,i+k)
   }
   path(p,'#bbbeff45',n>19?6:2);path(p,'#fffbfa',n>19?2:.6)
  }
  return ()=>{
   const q=t%4.6,a=x<0?w*(.32+hash(seed+floor(t/4.6))*.4):x
   const strength=x<0?exp(-q*2.6):.74
   c.globalAlpha=strength;glow(a,167,312,'#fff7fdab');bolt(a,70,10,40,floor(t*(x<0?1:4))+seed)
   c.globalAlpha=1
   for(let i=0;i<w;i++){
    const u=hash(i)*w,v=frac(hash(i+135)+t*(.92+hash(i)))*490
    path([u,v,u-9,v+22],'#fff2f132',.85)
   }
  }
 }
 function tideline(R){
  sky('#054852','#008886','#61c6ae','#ebd59f','#ebba81')
  grain(R,w*45)
  const a=R()*9
  for(let j=0;j<170;j++)oval(R()*w,340+R()*120,R()*2,'#89634285',R()*1.5)
  return ()=>{
   for(let k=0;k<3;k++){
    const p=[],q=t*.87+k*2
    for(let i=0;i<=w+2;i+=2){
     const u=i*.008+a
     const v=323-k*110+22*sin(u+q*.63)+29*sin(q)+14*cos(u*3+q)+12*noise(i/24,q)-near(i,265,139)*83
     p.push(i,v)
    }
    path([0,0,...p,w,0],['#2a9b9280','#00696c97','#00374956'][k])
    path(p,'#eaffed62',13);path(p,'#fffce6e6',3)
    for(let j=0;j<p.length-2;j+=2){
     const v=p[j+1],i=p[j]
     for(let z=0;z<3;z++){
      const d=hash(j*3+z+77)*.72+.28*sin(q*2+j+z)
      oval(i,v-49*d*d,1+hash(j+z)*3.6,'#f9fff3b3',1+hash(j*7+z)*2)
     }
    }
   }
  }
 }
 function eclipse(R){
  sky('#09080a','#211410','#080809');stars(R)
  const a=w*.5,r=min(123,w*.23)
  glow(a,213,r*2.36,'#ff9c3f')
  for(let i=0;i<2200;i++){
   const u=R()*tau,l=r*(1+R()**4*.95)
   path([a+cos(u)*r,213+sin(u)*r,a+cos(u)*l,213+sin(u)*l],'#ffb56819',1.35)
  }
  oval(a,213,r,'#fffcd9');rim(a,213,r+2,'#ffb548',4)
  const moon=canvas(),old=c;c=moon
  sphere(a,213,r-1,'#2c2624','#151418','#09090d','#060607')
  for(let i=0;i<570;i++){
   const u=R()*tau,d=sqrt(R())*(r-12),s=R()**4*9+1
   oval(a+d*cos(u),213+d*sin(u),s,'#00000037')
   rim(a+d*cos(u),213+d*sin(u),s,'#ffdfab0e',.86)
  }
  c=old
  return ()=>{
   const d=x<0?sin(t*.34)*r*.28:wind()*r*1.9
   c.drawImage(moon.canvas,d,3,moon.canvas.width/scale,moon.canvas.height/scale)
   const u=a-(d<0?-1:1)*r*.97
   glow(u,213,68+9*sin(t*2),'#ffffdacc')
   glow(a,213+r,52+8*sin(t*3),'#ffc7856b')
  }
 }
 function rally(R){
  sky('#2c5660','#ffce80','#d85623','#61230e')
  oval(w*.72,174,89,'#ffe7ac')
  ridge(272,74,'#ac512a');ridge(328,62,'#763420')
  rect(0,335,w,125,'#d38545');grain(R)
  let u=w*.41
  return ()=>{
   u+=((x<0?w*(.46+.14*sin(t*.82)):x)-u)*min(1,dt*3)
   const z=u+sin(t*25)*.8
   for(let i=0;i<150;i++){
    const q=frac(hash(i)-t*(.19+focus()*.74))
    rect(q*w,349+hash(i+104)*111,10+hash(i*7)*70,2,'#59250772')
   }
   for(let i=0;i<180;i++){
    const q=frac(t*(.44+focus())+hash(i))
    oval(z-42-q*490,345-q*hash(i+38)*119,q*51+4,'#ffe0a124')
   }
   local(z,325+sin(t*20)*2,cos(t*12)*.025,1.2,()=>{
    oval(0,23,83,'#3b201b7a',5)
    path([-65,4,-57,-28,-32,-31,-21,-49,22,-49,37,-26,64,-19,69,7],'#bd2814')
    path([-25,-27,-16,-45,19,-45,32,-27],'#182628')
    rect(0,-46,4,22,'#a71909');rect(-63,-18,129,6,'#ffda94')
    rect(60,-14,8,7,'#fff6bf')
    for(const k of [-41,44])local(k,8,t*(11+focus()*24),1,()=>{
     oval(0,0,18,'#211b17');oval(0,0,10,'#c1ac81')
     for(let j=0;j<5;j++)oval(6*cos(j*tau/5),6*sin(j*tau/5),2.3,'#48332b')
    })
   })
  }
 }
 function pagoda(R){
  sky('#ddd2b5','#f8efd9','#f1e6cc','#80795e')
  oval(w*.35,144,87,'#c63f29')
  for(let i=0;i<5;i++)ridge(270+i*57,119,['#b9b49e','#969688','#68706a','#343e3b','#181e1e'][i])
  const a=w*.65
  rect(a-2,36,4,274,'#292523')
  for(let i=0;i<5;i++){
   const b=101+44*i,r=43+i*10
   rect(a-r*.54,b,r*1.08,52,'#2a2320')
   for(let j=-2;j<=2;j++)rect(a+j*11,b+12,5,15,'#d69c68')
   path([a-r,b-9,a-r*.72,b-5,a,b-35,a+r*.72,b-5,a+r,b-9,a+r*.68,b+6,a-r*.68,b+6],'#171d1c')
  }
  grain(R,w*32)
  return ()=>{
   birds(frac(.24+t*.025)*(w+220)-160,115+16*sin(t),4)
   for(let i=0;i<124;i++){
    const u=frac(hash(i)+t*.065)*w,v=frac(hash(i+57)+t*.091)*490
    const k=near(u,v,93)
    oval(u+(u-x)*k*2,v+(v-y)*k*2,5,'#bf3929',1+abs(sin(i+t))*2,i+t)
   }
  }
 }
 function mills(R){
  sky('#86b3b0','#ffebc2','#ecd496','#839344')
  for(let i=0;i<80;i++)oval(R()*w,85+R()*130,20+R()*95,'#fff9e040',R()*15)
  ridge(330,42,'#697743');rect(0,330,w,130,'#77712d')
  for(let i=0;i<3600;i++){
   const v=R()*130
   oval(R()*w,330+v,v*.024+1,['#ff9630','#ffdc72','#b4331f','#e06840','#eeaa58'][floor(v/26)],v*.015+1)
  }
  let angle=0
  const row=series(max(2,w/320|0),i=>[w*(i+.45)/max(2,w/320|0),.58+.57*R()])
  return ()=>{
   angle+=dt*(.23+focus()*1.9)
   for(const [u,s] of row)local(u,333,0,s,()=>{
    path([-49,0,-28,-140,26,-140,50,0],'#fff3ce');path([8,0,8,-139,26,-139,50,0],'#bf936b')
    path([-41,-136,0,-183,41,-136],'#452c25');rect(-10,-34,20,34,'#33281e')
    rect(-44,-58,88,6,'#5b3d2a')
    for(let j=0;j<4;j++)local(0,-135,j*PI/2+angle/s,1,()=>{
     rect(-2,0,5,120,'#32271d');rect(3,30,17,89,'#fff4d4')
     for(let k=30;k<120;k+=9)rect(3,k,17,1.5,'#63402b')
    })
    oval(0,-135,9,'#723a22')
   })
  }
 }
 function regatta(R){
  sky('#f9e0b7','#fdf3d4','#478f8b','#064c55')
  ridge(210,41,'#96b0a0');rect(0,199,w,260,'#1a7d82')
  const boats=series(max(3,w/245|0),i=>[i,.54+R()*.71])
  return ()=>{
   for(let j=0;j<22;j++){
    const b=207+j*13
    const wave=i=>b+sin(i*.027+t*2+j)*5+sin(i*.013-t*2)*7
    const p=[]
    for(let i=0;i<w+12;i+=9)p.push(i,wave(i))
    path([...p,w,460,0,460],j%2?'#15666e':'#1b8182');path(p,'#a9d8bd',1.25)
    for(const [i,s] of boats)if(j===floor(2+12*(s-.54))){
     const a=frac((i+.55)/boats.length+t*.034*s)*(w+160)-80
     local(a,wave(a),wind()*.35+sin(t*2+i)*.09,s,()=>{
      path([-65,-18,66,-18,43,1,-46,1],'#212c2e')
      rect(-4,-159,3,142,'#252926')
      path([0,-149,0,-24,57,-24],i%2?'#fc762d':'#fff6d2')
      path([-9,-134,-9,-24,-60,-24],i%2?'#fef2cf':'#d93921')
      path([-4,-161,21,-155,-4,-150],'#d9351b')
     })
    }
   }
  }
 }
 function chalet(R){
  sky('#1e2939','#8f99a7','#ffc2a1')
  stars(R)
  ridge(292,135,'#bac1cd');ridge(319,105,'#6a7985')
  for(let i=0;i<w;i+=8)pine(i,381,48+R()*198,'#21393f')
  rect(0,351,w,109,'#d6dfe5')
  const a=w*.48
  local(a,345,0,1,()=>{
   rect(-94,-84,188,102,'#7a402a');rect(40,-139,20,72,'#643321')
   for(let j=0;j<12;j++)rect(-94,-83+8*j,188,2,'#402d24')
   path([-115,-72,0,-161,115,-72],'#502d25')
   path([-120,-74,0,-164,120,-74],'#fff9ec',15)
   for(let j=-1;j<=1;j++){
    rect(j*60-14,-55,28,37,'#ffbd54');rect(j*60,-55,3,37,'#613524');rect(j*60-14,-42,28,3,'#613524')
    glow(j*60,-35,68,'#ff951a88')
   }
  })
  for(let i=0;i<14;i++)oval(R()*w,395+R()*66,215,'#f6f6f8',R()*35)
  return ()=>{
   for(let i=0;i<40;i++){
    const q=frac(i/40+t*.23)
    oval(a+50+sin(q*8+t)*10+wind()*q*80,204-q*142,6+q*22,'#eee7dc1e')
   }
   for(let i=0;i<w*.49;i++){
    const r=.6+2.9*hash(i),v=frac(hash(i+10)+t*.086*r)*480
    oval(frac(hash(i+53)+(sin(t+i)*13+wind()*v*.6)/w)*w,v,r,'#ffffffc3')
   }
  }
 }
 function airshow(R){
  sky('#72a9b2','#feddaa')
  for(let i=0;i<96;i++){
   const u=R()*w,b=350+R()*135
   const r=45+R()*76
   glow(u,b,r*1.74,'#fff4dbed')
   for(let j=0;j<11;j++)oval(u+R()*r,b+R()*38,r*(.2+R()*.52),'#fff7e4a0')
  }
  let v=156,vy=0
  const tail=series(130,()=>v)
  return ()=>{
   const a=w*.68,target=y<0?137+sin(t*2)*70:y
   vy+=(target-v)*dt*16;vy*=exp(-5*dt);v+=vy*dt
   tail.unshift(v);tail.pop()
   for(let i=129;i>0;i--)oval(a-55-i*w*.006,tail[i]+sin(t*3+i*.1)*i*.1,4+i*.17,'#fffff599')
   local(a,v,vy*.002,min(1,w/510),()=>{
    oval(-9,0,81,'#d9481f',16);oval(-65,-14,16,'#ba3221',19,-.5)
    rect(-29,-37,17,47,'#472e20');rect(32,-37,4,52,'#472e20')
    oval(1,-39,66,'#fe6924',6);oval(0,12,68,'#9c281c',6)
    oval(69,0,9,'#fffcdb91',9+abs(sin(t*24))*40)
    oval(70,0,7,'#482d21');oval(0,25,8,'#30271e')
   })
  }
 }
 function viaduct(R){
  sky('#211925','#994339','#ff903c','#ffd96c')
  oval(w*.38,209,73,'#ffdc89')
  for(let i=0;i<w;i+=19){
   const v=190+R()*110
   rect(i,v,21,357-v,'#66353b')
   for(let j=v+5;j<338;j+=9)rect(i+7,j,4,4,'#ffba6780')
  }
  const ink='#211e28'
  rect(0,325,w,135,'#42282f')
  for(let i=0;i<1500;i++)rect(R()*w,325+R()*135,R()*35,1,'#eca55a62')
  for(let j=-1;j<2;j++){
   const a=w*(.23+j*.54),r=w*.54
   const curve=q=>75+176*4*q*(1-q)
   poly(101,i=>[a+r*i/100,curve(i/100)],ink,6)
   for(let k=0;k<36;k++)rect(a+r*k/36,curve(k/36),2,294-curve(k/36),ink)
   rect(a-12,57,24,304,ink);rect(a-4,52,8,5,'#ff392b')
  }
  rect(0,289,w,22,ink)
  let q=0
  return ()=>{
   q+=dt*(.12+focus()*.55)
   for(let i=0;i<w/49;i++){
    const u=frac(hash(i+seed)+q*(i%2?1:-.89))*w,v=i%2?279:285
    rect(u-15,v-3,31,10,ink);rect(u-9,v-9,15,8,ink)
    glow(u,v,24,i%2?'#ff4517':'#ffeb9e');rect(u,v,6,3,'#fff2b4')
   }
  }
 }
 function fair(R){
  sky('#2b2434','#b84b52','#ffc35c');stars(R)
  for(let i=0;i<w;i+=48){
   const b=353+R()*48
   rect(i,b,48,460-b,'#341d28');path([i,b,i+24,b-62,i+48,b],'#a42d2b')
   for(let j=0;j<4;j++)oval(i+12*j,b,3,'#ffde6f')
  }
  let a=0,s=.15
  const u=w*.5,r=min(162,w*.37)
  return ()=>{
   s+=((x<0?.18:wind()*1.2)-s)*min(1,dt*2);a+=s*dt
   path([u-90,409,u,209,u+90,409],'#341c29',15)
   for(const k of [1,.92,.55])rim(u,209,r*k,'#412432',4)
   for(let i=0;i<18;i++){
    const q=i*tau/18+a,b=u+cos(q)*r,d=209+sin(q)*r
    path([b,d,u,209,u+r*cos(q+.35)*.55,209+r*sin(q+.35)*.55,b,d],'#4b2631',1.6)
    local(b,d,s*.28+sin(q*3)*.09,1,()=>{
     rect(-13,3,26,20,i%2?'#da5232':'#75313b');rect(-10,5,20,9,'#ffe7a3');rect(-15,0,30,4,'#311e29')
    })
    for(let j=1;j<8;j++)oval(mix(u,b,j/8),mix(209,d,j/8),2.4,sin(t*5-j)>0?'#fffdb8':'#ff9c49')
   }
   oval(u,209,22,'#ffb861');glow(u,209,73,'#ffe043')
  }
 }
 function record(R){
  sky('#c74019','#ed7b2f');grain(R)
  const a=w*.45,r=min(289,w*.41),k=R()*5
  oval(a+8,246,r,'#4117096b')
  const g=c.createConicGradient(k,a,226)
  for(let i=0;i<=12;i++)g.addColorStop(i/12,['#171411','#373331','#131212','#191716','#585657','#161414'][i%6])
  oval(a,226,r,g)
  for(let j=r*.35;j<r;j+=2.4)rim(a,226,j,'#00000075',.9)
  return ()=>{
   local(a,226,t*2,r/260,()=>{
    oval(0,0,92,'#f7cf63');path([-81,0,0,-77,81,0],'#e04121')
    c.font='bold 19px Georgia';c.fillStyle='#221b14';c.textAlign='center';c.fillText('STEREO',0,43)
    oval(0,0,8,'#352e23')
   })
   const u=a+r*(.43+.46*focus()),v=226+.15*r
   path([a+r+30,47,u+56,v-18,u,v],'#211d16',18);path([a+r+30,47,u+56,v-18,u,v],'#d6c7a8',10)
   sphere(a+r+30,47,31,'#fffbe4','#777067','#181513');rect(u-17,v-11,44,22,'#151414')
  }
 }
 function keys(R){
  sky('#301417','#942827','#3e1417')
  const n=max(9,floor(w/59)),l=w/n,notes=series(n,()=>R()*8),depth=series(n,()=>0)
  grain(R)
  const ivory=c.createLinearGradient(0,110,0,355)
  ;['#9a774d','#eee4cf','#fffaf1','#fcf2da','#cfae81'].forEach((col,i)=>ivory.addColorStop([0,.13,.41,.96,1][i],col))
  for(let j=0;j<4;j++)rect(0,98+j*2,w,2,['#4c210e','#e8b063','#ffe09d','#4c210e'][j])
  return ()=>{
   for(let k=0;k<n;k++){
    const a=k*l,target=near(a+l*.5,240,61)*21+max(0,cos(t*3+notes[k]))**35*11
    const v=depth[k]+= (target-depth[k])*(1-exp(-dt*18))
    rect(a,110,l-2,253-v,'#ae8864');rect(a,110,l-2,241-v,v>10?'#ffd672':ivory)
    if(v>3)glow(a+l*.5,80,68,'#ffca397a')
    oval(a+l*.5,96-frac(t*.46+notes[k])*80,2+v*.2,'#ffc65a')
   }
   for(let k=1;k<n;k++)if(![0,3].includes(k%7)){
    const a=k*l
    rect(a-l*.31,110,l*.62,143,'#130f0c');rect(a-l*.25,112,l*.5,125,'#272220')
    rect(a-l*.25,117,2,113,'#695944');rect(a-l*.23,234,l*.46,4,'#65574b')
   }
  }
 }
 function billiards(R){
  sky('#11534a','#218264','#104b42')
  grain(R,w*46)
  const r=min(23,w/23),shade=['#f4ba25','#205799','#cf3222','#693153','#e48224','#276642','#9b2121','#171418']
  for(const a of [0,w/2,w])for(const b of [0,h])oval(a,b,32,'#071713')
  const balls=[]
  for(let j=0;j<5;j++)for(let k=0;k<=j;k++)balls.push({u:w*.58+j*1.78*r,v:230+(2*k-j)*r*1.01,du:0,dv:0})
  balls.unshift({u:w*.17,v:230+R()*12,du:w*.46,dv:0})
  let lastTap=0
  return ()=>{
   if(tap!==lastTap){
    lastTap=tap
    const cue=balls.reduce((a,b)=>hypot(b.u-x,b.v-y)<hypot(a.u-x,a.v-y)?b:a)
    cue.du=max(-810,min(810,(cue.u-x)*5));cue.dv=max(-810,min(810,(cue.v-y)*5))
    if(hypot(cue.du,cue.dv)<120)cue.du=520
   }
   for(let step=0;step<6;step++){
    for(const [i,a] of balls.entries()){
     a.u+=a.du*dt/6;a.v+=a.dv*dt/6
     a.du*=exp(-.034*dt);a.dv*=exp(-.034*dt)
     if(a.u<r||a.u>w-r){a.du*=-.96;a.u=max(r,min(w-r,a.u))}
     if(a.v<r||a.v>h-r){a.dv*=-.96;a.v=max(r,min(h-r,a.v))}
     for(let j=0;j<i;j++){
      const b=balls[j],d=hypot(a.u-b.u,a.v-b.v)||.001
      if(d>=2*r)continue
      const u=(a.u-b.u)/d,v=(a.v-b.v)/d
      const f=max(0,(b.du-a.du)*u+(b.dv-a.dv)*v)*.986
      a.du+=u*f;a.dv+=v*f;b.du-=u*f;b.dv-=v*f
      a.u+=u*(r-d/2);b.u-=u*(r-d/2);a.v+=v*(r-d/2);b.v-=v*(r-d/2)
     }
    }
   }
   for(const [i,{u,v}] of balls.entries()){
    const color=i?shade[(i-1)%8]:'#fffbde'
    oval(u+4,v+7,r,'#071d1a88')
    sphere(u,v,r,'#fffef1',color,color,'#130e13')
    if(i){
     oval(u,v,r*.42,'#fff8df');c.fillStyle='#13130e';c.textAlign='center';c.font='bold '+r*.5+'px Arial';c.fillText(i,u,v+r*.17)
    }
   }
  }
 }
 function pendula(R){
  sky('#201814','#563c29','#1d1615')
  const n=max(8,floor(w/51)),r=min(19,w/n*.4),phase=R()*3
  return ()=>{
   for(let i=0;i<n;i++){
    const u=(i+.5)*w/n,l=132+240*i/n
    const theta=.58*sin((2.8-.95*i/n)*t+i*.41+phase)+.4*near(u,l,113)*Math.sign(u-x)
    const a=u+sin(theta)*l,b=cos(theta)*l
    path([u-6,0,a,b,u+6,0],'#ffe9bb77',1)
    sphere(a,b,r,'#fffbe8','#efbe69','#935327','#543222','#ffdb84')
    glow(a-r*.38,b-r*.5,7,'#fffdec')
   }
  }
 }
 function rope(R){
  rect(0,0,w,h,'#1d1f22')
  grain(R);const ropes=series(13,()=>series(77,()=>({d:0,v:0})))
  const phase=R()*7
  return ()=>{
   for(const [j,line] of ropes.entries()){
    const b=69+j*26
    for(let z=0;z<6;z++){
     for(let i=1;i<76;i++){
      const p=line[i],a=w*i/76
      const force=(line[i-1].d+line[i+1].d-2*p.d)*2300-p.d*10
      p.v+=(force+near(a,b,76)*(y-b)*320)*dt/6
      p.v*=exp(-dt*.62)
     }
     for(const p of line)p.d+=p.v*dt/6
    }
    const level=i=>b+line[i].d+sin(i*PI/76)*29*sin(t*2+i*.11+j*.3+phase)
    const bead=38+33*sin(t*.71+j*.57)
    poly(77,i=>[i*w/76,level(i)],['#f6ce58','#f77740','#f5f0d5','#80ccaf'][j%4],3)
    const i=floor(bead);sphere(bead*w/76,mix(level(i),level(i+1),frac(bead)),10,'#fffde9','#eca265','#451e10')
   }
  }
 }
 function mercury(R){
  sky('#b2b4ad','#faf7ed','#88847a','#403f3d')
  const balls=series(max(6,w/76),()=>[R()*w,R()*h,12+R()**2*65,R()*6])
  return ()=>{
   for(const [a,b,r,k] of balls){
    const q=near(a,b,172)*.74,u=a+(x-a)*q+26*sin(t+k),v=b+(y-b)*q+26*cos(t*1.4+k)
    const g=c.createLinearGradient(u,v-r,u,v+r)
    ;['#18171b','#ccc7b5','#ffffff','#adaea2','#131414','#272427','#ece6d3','#353435'].forEach((col,i)=>g.addColorStop([0,.09,.31,.47,.49,.65,.91,1][i],col))
    oval(u+9,v+r,r*.96,'#14131530',r*.17);oval(u,v,r,g)
    rim(u,v,r,'#eeeadd',1.4);oval(u-r*.26,v-r*.46,r*.4,'#ffffffed',r*.12,-.45)
    oval(u+r*.53,v+r*.27,r*.16,'#ff632996',r*.074,-.39)
   }
  }
 }
 function wax(R){
  sky('#35081e','#1b081a','#6d0719')
  const blob=series(max(5,w/152),()=>[R()*w,R(),26+R()*65])
  const buf=document.createElement('canvas')
  buf.width=min(800,Math.round(w*.6));buf.height=260
  const ctx=buf.getContext('2d'),img=ctx.createImageData(buf.width,260),field=new Float32Array(buf.width*260)
  return ()=>{
   field.fill(0)
   function add(a,b,r){
    const s=buf.width/w
    for(let j=max(0,floor((b-r*3)*.565));j<min(260,(b+r*3)*.565);j++){
     const d=(j/.565-b)**2+1
     for(let i=max(0,floor((a-r*3)*s));i<min(buf.width,(a+r*3)*s);i++){
      field[j*buf.width+i]+=max(0,r*r/(d+(i/s-a)**2)-1/9)
     }
    }
   }
   for(const [a,k,r] of blob)add(a+67*sin(t*.45+k*32),215+191*cos(t*.51+k*9),r)
   if(x>=0)add(x,y,69)
   const d=img.data
   for(let i=0;i<field.length;i++){
    const q=field[i],j=4*i
    d[j]=255;d[j+1]=43+176*exp(-abs(q-.97)*4);d[j+2]=24+46*exp(-q);d[j+3]=q>.94?255:q*135
   }
   ctx.putImageData(img,0,0);c.drawImage(buf,0,0,w,h)
  }
 }
 function fabric(R){
  rect(0,0,w,h,'#242222')
  const phase=R()*6
  return ()=>{
   const n=Math.ceil(w/36)
   function point(i,j){
    const a=w*i/n,b=j*26,k=sin(a*.016+b*.009+t*2+phase),r=near(a,b,150)
    return [a+17*k+16*sin(b*.02+t)+r*(a-x)*.53,b+30*cos(a*.012+t*1.6+phase)+15*k-r*92]
   }
   for(let j=-3;j<25;j++)for(let i=-3;i<n+3;i++){
    const col=(floor(i/2)+floor(j/2))%2?'#ed4b1e':'#fff2c4'
    const p=[...point(i,j),...point(i+1,j),...point(i+1,j+1),...point(i,j+1)]
    path(p,col);path([...p,p[0],p[1]],col,1.4)
    c.globalAlpha=.23*(1+sin(i*.41+j*.23+t*2+phase))
    path(p,'#180b11');c.globalAlpha=1
   }
  }
 }
 function sand(R){
  sky('#0c191b','#184743','#0c191b')
  grain(R)
  const r=min(w/254,1)
  stars(R,w*.3)
  for(let j=0;j<9;j++)rim(w/2,221,224+28*j,'#ffdf9b29',1)
  for(let j=0;j<144;j++)local(w/2,221,j*tau/144,1,()=>rect(0,234,1.5,j%6?11:27,'#ffda9073'))
  return ()=>{
   local(w/2,221,wind()*.49,r,()=>{
    glow(0,5,185,'#ffce563d');const p=frac(t*.078+.21),flip=PI*unit((p-.88)/.12)
    c.rotate(flip)
    for(const k of [-1,1]){
     rect(-138,k*186-10,276,20,'#b47837');rect(-138,k*186-10,276,3,'#ffdf95')
     rect(k*127-4,-176,8,352,'#d59748')
     c.save();c.scale(1,k)
     c.beginPath();c.moveTo(-110,-175);c.bezierCurveTo(-109,-46,-6,-38,-5,0);c.lineTo(5,0);c.bezierCurveTo(6,-38,109,-46,110,-175);c.closePath()
     c.fillStyle='#bbfff516';c.fill();c.strokeStyle='#edfff1a6';c.lineWidth=2;c.stroke();c.clip()
     const q=unit(p/.88)
     if(k>0)rect(-119,-171+170*sqrt(q),238,172,'#efae51')
     else path([-145,-175,145,-175,145,-211+q*134,0,-169+q*150,-145,-211+q*134],'#fbc258')
     oval(-85,-143,5,'#fffbdc9c',43,-.23);c.restore()
    }
    if(p<.88)for(let j=0;j<150;j++)rect(hash(j)*5-2.5,frac(t*1.6+hash(j+17))**2*169,1.6,2.6,'#ffe276')
   })
  }
 }
 function prism(R){
  rect(0,0,w,h,'#150d13')
  const shapes=series(24,()=>[R()*340,R()*170,R()*90,R()*tau])
  // All sixteen mirrored sectors use the same moving drawing.
  const wedge=document.createElement('canvas')
  wedge.width=Math.ceil(254*scale);wedge.height=Math.ceil(600*scale)
  const ctx=wedge.getContext('2d')
  ctx.scale(wedge.width/254,wedge.height/600);ctx.translate(0,600)
  return ()=>{
   const main=c;c=ctx;c.fillStyle='#150d13';c.fillRect(0,-600,254,600)
     for(const [a,b,r,k] of shapes){
      const u=sin(t*.47+k)*r,v=-a+cos(t*.66+k)*67
      const col=['#ff7259','#f4c53d','#ffeff0','#27a492','#721d39'][floor(k*4)%5]
      poly(4,i=>[u+r*sin(i*PI/2+t+k),v+r*cos(i*PI/2+t+k)],col)
      rim(u,v,b,col,7)
     }
   c=main
   local(w*.5,230,t*.08+wind(),1,()=>{
    for(let j=0;j<16;j++)local(0,0,tau*(j+j%2)/16,1,()=>{
     if(j%2)c.scale(-1,1)
     c.beginPath();c.moveTo(0,0);c.lineTo(0,-w-h);c.lineTo((w+h)*.42,-w-h);c.closePath();c.clip()
     c.drawImage(wedge,0,-600,254,600)
    })
   })
  }
 }
 function grove(R){
  sky('#07161c','#265547','#081516')
  for(let i=0;i<68;i++){
   const a=R()*w
   path([a,0,a+R()*33,0,a+50,460,a-19,460],'#071a204d')
  }
  ridge(483,110,'#081911')
  const fungi=series(max(9,w/56),i=>[R()*w,315+R()*110,.26+R()**2*1.7,i])
  fungi.sort((a,b)=>a[1]-b[1])
  grain(R)
  return ()=>{
   for(const [a,b,r,i] of fungi)local(a,b,.13*sin(i),r,()=>{
    const light=near(a,b-87*r,120)
    glow(0,-85,88+55*light,i%3?'#ff62337f':'#fdb54d87')
    path([-13,0,-5,-88,7,-88,13,0],'#d5bb84')
    oval(0,-86,48,'#f9c684',13)
    for(let j=-45;j<46;j+=6)path([0,-75,j,-88],'#9c632c',1)
    c.beginPath();c.arc(0,-87,48,PI,tau);c.fillStyle=light>.45?'#ffda55':i%3?'#dd4119':'#ec9935';c.fill()
    for(let j=0;j<14;j++)oval(37*cos(j*5)*hash(j+17),-96-27*hash(j),2+hash(j+8)*3,'#fff0be')
    glow(0,-85,27+light*46+6*sin(t*2+i),'#ffce659d')
   })
   for(let i=0;i<84;i++)oval(hash(i)*w+19*sin(t+i),405-frac(t*.12+hash(i+3))*291,1.4+sin(i+t),'#ffe97e')
  }
 }
 function wings(R){
  sky('#ffefd3','#f2cb90','#c7aa73')
  for(let j=0;j<95;j++)glow(R()*w,R()*460,30+R()*59,'#fffbd471')
  const swarm=series(max(10,w/66),()=>[R()*w,R()*h,R()*tau,.29+R()*.73])
  return ()=>{
   for(const [a,b,q,s] of swarm){
    const u=a+sin(t+q)*49,v=b+sin(q+t*1.53)*37
    local(x<0?u:mix(u,x,.53),x<0?v:mix(v,y,.53),q+.37*sin(t*3+q),s,()=>{
     c.scale(.22+.78*abs(sin(t*6+q)),1)
     for(const k of [1,-1]){
      c.save();c.scale(k,1)
      oval(23,15,22,'#231e18',28,-.4)
      oval(35,-19,45,'#231e18',23,-.68)
      for(let j=0;j<5;j++){
       const z=j*.22-.99
       path([3,0,58*cos(z),58*sin(z),57*cos(z+.18),57*sin(z+.18)],j%2?'#ef5b18':'#ff951b')
      }
      oval(21,14,16,'#fa7215',19,-.36)
      for(let j=0;j<9;j++)oval(47+j*2,-41+j*4,1.95,'#fff7cd')
      path([0,-9,7,-36,13,-40],'#231e18',1.5);c.restore()
     }
     oval(0,0,5,'#211c17',25)
    })
   }
  }
 }
 function pond(R){
  sky('#0c2d29','#225948','#17332c');grain(R)
  for(let j=0;j<120;j++)rim(R()*w,R()*460,R()*39,'#98d8a52c',1.4,R()*19)
  const fish=series(max(5,w/161),i=>({a:R()*w,b:R()*h,z:R()*tau,i}))
  const pads=series(w/48,()=>[R()*w,R()>.5?R()*85:398+R()*74,15+R()*48,R()*tau])
  return ()=>{
   for(const f of fish){
    const {a,b,z,i}=f
    const goal=Math.atan2((y<0?230+151*sin(i+t*.52):y)-b,(x<0?w*(.5+.42*cos(i+t*.49)):x)-a)
    f.z+=dt*(2.2*sin(goal-z)+.14*sin(t*3+i))
    f.a+=cos(f.z)*dt*66;f.b+=sin(f.z)*dt*66
    local(a,b,z,.72+hash(i)*.47,()=>{
     const wave=sin(t*5+i)*14
     path([-44,wave*.66,-82,wave-20,-75,wave,-82,wave+17],'#ffe2b1a5')
     for(const k of [-1,1])oval(7,k*15,13,'#fdd89fac',6,-k*.63)
     for(let j=12;j>=0;j--){
      const d=wave*j*j/172
      oval(21-j*6,d,6+12*sin((j+3)*.204),i%3===0?'#ffa725':'#fff1cf')
      if(j%5<2)oval(21-j*6,d+sin(j)*3,7,'#ea4413')
     }
     for(const k of [-1,1])oval(22,k*8,2.5,'#1c170f')
    })
   }
   for(const [u,v,r,q] of pads)local(u,v+.9*sin(t+q),q,r/50,()=>{
    c.beginPath();c.moveTo(0,0);c.arc(0,0,50,.34,tau);c.fillStyle=q>3?'#719036':'#416634';c.fill()
    for(let j=1;j<13;j++)path([0,0,47*cos(.5*j),47*sin(.5*j)],'#def76c35',1)
    if(q>4.8)for(let j=0;j<9;j++)oval(cos(j*.7)*13,sin(j*.7)*13,14,'#ffd6d2',6,j*.7)
   })
   if(x>=0)rim(x,y,frac(t)*68,'#fff9cc7a',1)
  }
 }
 function silk(R){
  sky('#17231b','#597549','#19241b')
  for(let i=0;i<160;i++)glow(R()*w,R()*460,R()*130,'#fffb9754')
  const a=w*(.44+R()*.12)
  return ()=>{
   const n=25
   function point(i,j){
    const u=tau*i/n,r=8+j**1.35*5.9
    const b=a+r*cos(u)*1.47,d=209+r*sin(u)+7*sin(t+i)*j/21,z=near(b,d,139)
    return [b+(x-b)*z*.71,d+(y-d)*z*.71]
   }
   for(let i=0;i<n;i++){
    poly(28,j=>point(i,j),'#ffffeb8e',1)
    for(let j=1;j<24;j++){
     const [u,v]=point(i,j),[b,d]=point(i+1,j)
     path([u,v,(u+b)/2,(v+d)/2+3,b,d],'#f5ffde88',.85)
     if(hash(i*83+j)>.73)sphere(u,v,1.4+hash(i+j)*3,'#ffffff','#788773','#efffdc')
    }
   }
   const [u,v]=point(4,7+4*sin(t))
   for(let i=0;i<8;i++)path([u,v,u+cos(i*.79+t*.12)*19,v+sin(i*.79)*20,u+cos(i*.79)*27,v+sin(i*.79)*26],'#1d1e14',2)
   oval(u,v,8,'#1a1814',13);oval(u,v-5,3,'#ee8a35')
  }
 }
 function seeds(R){
  sky('#425858','#849585','#efc992')
  for(let j=0;j<170;j++)glow(R()*w,R()*h,20+R()*85,'#fffbc938')
  const a=w*.36
  function tuft(u,v,q,s){
   local(u,v,q,s,()=>{
    path([0,0,0,-33],'#fffbe6bb',.8)
    oval(0,0,1.4,'#53321e',5)
    for(let j=-6;j<=6;j++)path([0,-33,sin(j*.21)*13,-33-cos(j*.21)*10],'#fffff2a3',.8)
   })
  }
  return ()=>{
   const k=sin(t*.9)*12+wind()*34
   path([a-75,460,a-24,310,a+k,219],'#536035',6);oval(a+k,219,15,'#785630')
   for(let i=0;i<190;i++){
    const q=i*2.4,r=9+hash(i)*81
    tuft(a+k+sin(q)*r,219-cos(q)*r,q,.6+hash(i+83))
   }
   for(let i=0;i<57;i++){
    const q=frac(hash(i+seed)+t*.078),d=.59+wind()*.94
    tuft(a+k+q*w*d,220-134*q+sin(i)*131+sin(t*2+i)*17,1+q*4+i,.6+hash(i+11))
   }
  }
 }
 function cavern(R){
  sky('#512537','#f08144','#ffdb76','#321e2a')
  oval(w*.47,258,94,'#fff4bd');ridge(420,96,'#9d4240')
  for(let i=0;i<w;i+=3){
   const q=abs(i/w-.5)*2,r=q**5*430+noise(i/50)*60
   rect(i,0,4,r+R()*22,'#181320');rect(i,464-r,4,470,'#211723')
  }
  const bats=series(67,()=>[R(),R(),R()])
  return ()=>{
   for(const [a,b,k] of bats){
    const u=frac(a+t*.16)*(w+160)-80,v=117+b*186+28*sin(t*2+k*21)
    const d=near(u,v,104)
    local(u+(u-x)*2*d,v+(v-y)*2*d,.4*sin(a*32+t),.18+k**3,()=>{
     const l=sin(t*12+b*44)*22
     for(const j of [-1,1])path([0,1,j*18,-10,j*34,l,j*22,l*.6+3,j*17,l*.6+9,j*10,3,0,10],'#19131b')
     oval(0,1,5,'#19131b',10)
    })
   }
  }
 }
 function cranes(R){
  sky('#f4dcc1','#fff8e7','#e5c7ab')
  grain(R,w*71)
  const flock=series(max(5,w/144),()=>[R(),R(),.38+R()*.84])
  return ()=>{
   for(const [a,b,r] of flock){
    const u=frac(a+t*.049)*(w+300)-150,v=98+b*258+sin(t*2+a*9)*25
    local(u,v+(y<0?0:(y-v)*.49),.1*sin(t+a*8),r,()=>{
     const k=sin(t*2.7+b*8)*56-25
     path([-16,0,24,k-28,21,5],'#a33b22')
     path([-10,21,-102,-32,9,4,41,-61,72,-48,47,-44,19,27],'#ee5528')
     path([19,27,41,-61,47,-44],'#a92f1b')
     path([-7,20,-61,k,35,4],'#ff9461')
     path([-7,20,-61,k,1,10],'#bf321a')
    })
   }
  }
 }
 function pixels(R){
  const H=192,W=Math.round(w*H/h),mid=W>>1
  const layer=document.createElement('canvas')
  layer.width=W;layer.height=H
  const g=layer.getContext('2d',{alpha:false}),ink='#0e1626',gold='#ffbd55',cream='#fff5b1'
  const box=(a,b,l,d,col)=>{g.fillStyle=col;g.fillRect(floor(a),floor(b),Math.ceil(l),Math.ceil(d))}
  function line(a,b,A,B,col,width=1){
   let len=max(abs(A-a),abs(B-b),1)
   for(let i=0;i<=len;i++)box(mix(a,A,i/len),mix(b,B,i/len),width,width,col)
  }
  function disk(a,b,r,col,s=r){
   for(let i=-s;i<=s;i++){let m=floor(r*sqrt(max(0,1-(i/s)**2)));box(a-m,b+i,2*m+1,1,col)}
  }
  function skyBands(cols){
   const grad=g.createLinearGradient(0,0,0,H)
   cols.forEach((col,i)=>grad.addColorStop(i/(cols.length-1),col))
   box(0,0,W,H,grad)
  }
  function pineTree(a,b,l,col){
   box(a,b-l,1,l,col)
   for(let j=0;j<l;j++){
    const v=floor((.05+.21*R())*j)
    line(a-v,b-l+j+v*.48,a+v,b-l+j,col)
   }
  }
  function woods(y0,depth,col,pines){
   for(let j=0;j<W;j++){
    let u=j/depth+seed*2+y0,v=floor(y0-depth*(noise(u)*.67+noise(3*u)*.23+noise(13*u)*.08+.035*R()))
    box(j,v,1,H,col)
    if(pines&&R()<.31)pineTree(j,v+2,4+R()*pines,col)
   }
  }
  function windowpane(a,b,l,d){
   box(a-1,b-1,l+2,d+2,ink);box(a,b,l,d,gold);box(a,b,l,d*.63,cream)
   for(let j=3;j<l;j+=4)box(a+j,b,1,d,'#a84f38')
  }
  function leaves(a,b,r){
   for(let j=0;j<36;j++){
    const u=a+(R()-.5)*r*2,v=b+(R()-.5)*r*.9
    box(u,v,1+R()*5,1+R()*2,['#32182f','#671a35','#c62d32','#ff5832','#ff964b'][floor(R()*4+max(0,(b-v)/r))])
   }
  }
  function frameTrees(){
   for(let side of [0,1]){
    g.save()
    if(side){g.translate(W,0);g.scale(-1,1)}
    const span=min(W*.29,125)
    for(let j=0;j<17;j++){
     const a=R()*span,b=R()*31+2-18*a/span
     line(0,b+31,a*.42,b+5,ink,4);line(a*.42,b+5,a,b,ink,2)
     leaves(a,b,14);leaves(a*.53,b+4,12)
     if(j<11){line(0,191,a,180+R()*6,ink,3);leaves(a,177+R()*14,15)}
    }
    g.restore()
   }
  }
  function reflections(y0){
   const buf=document.createElement('canvas')
   buf.width=W;buf.height=y0;const ctx=buf.getContext('2d')
   return time=>{
    ctx.drawImage(layer,0,0)
    box(0,y0,W,H-y0,'#152a3a')
    for(let j=0;j<H-y0;j++){
     const u=sin(time*2+j*.78)*(1+j*.08)+cos(j*33-time)*3
     g.globalAlpha=.73-j*.006
     g.drawImage(buf,0,y0-1-j, W,1,floor(u),y0+j,W,1)
    }
    g.globalAlpha=1
    for(let j=0;j<W*1.7;j++){
     let a=hash(j)*W,b=y0+hash(j+392)*(H-y0)
     box(a+4*cos(time+j),b,2+hash(j+4)*9,1,sin(time*2+j)>.71?'#cbffff80':'#061a2c80')
    }
   }
  }
  function ravine(){
   skyBands(['#152940','#8bbfc1','#fcce96'])
   woods(76,98,'#42647b',7);woods(91,75,'#28455f',11);woods(124,73,'#142942',23)
   const A=floor(W*.56),top=28,Y=134,bridge=89,L=floor(W*.21)
   const spread=min(1.55,W/283)
   for(let i=-floor(112*spread);i<112*spread;i++){
    const edge=top+floor(39*(i/(110*spread))**2+noise(i/22)*17)
    box(A+i,edge,1,Y-edge,['#1d3649','#2b4e60','#335e69'][floor(2.99*noise(i/6))])
    for(let j=0;j<9;j++)box(A+i,edge+R()*61,R()*5,1+R()*4,'#0b273467')
    if(R()>.64)pineTree(A+i,edge+1,R()*17+6,'#173442')
   }
   for(let j=0;j<W*2;j++){
    const a=R()*W,b=43+R()*88
    if(abs(a-A)<(80+12*noise(b/9))*spread)continue
    const l=R()*17+4
    for(let k=0;k<9;k++){
     box(a+R()*l,b+R()*9,l*.27,1+R()*6,k%3?'#081d30a6':'#37506599')
    }
   }
   const streams=[]
   for(let [dx,sw,start] of [[-62,9,53],[-39,14,41],[-17,38,32],[24,7,33],[43,16,49],[69,5,64]]){
    for(let i=0;i<sw*spread;i++){
     const a=A+floor(dx*spread)+i,b=start+floor(noise(i/6)*4+noise(i/18)*3),l=Y-b
     box(a,b-1,1,2,'#82aaa9')
     box(a,b,1,l,['#427487','#6cabb0','#94cec6','#c1e8d4'][floor(noise(i/5,dx)*3+R())])
     box(a,b,1,1+R()*2,'#cce8d6')
     if(i<sw*.13||i>sw*spread-sw*.13)box(a,b,1,l,'#0b29498c')
     streams.push([a,b,l])
    }
   }
   for(let j=0;j<190;j++)disk(A+(R()*162-81)*spread,Y-R()*6,2+floor(R()*8),'#a7dad7a6')
   for(let j=0;j<6;j++){
    const v=111-14*j,u=L-18+j*2
    box(u,v,36-j*4,13,ink);windowpane(u+4,v+3,28-j*4,4)
    for(let i=0;i<7;i++)box(u-8+i*2,v-i,52-j*4-i*4,1,'#11172b')
    box(u-8,v,52-j*4,1,'#985036')
   }
   box(L,16,1,21,ink);box(L-1,23,3,2,gold)
   for(let side of [-1,1]){
    let edge=min(167,W*.235)
    for(let j=0;j<edge;j++){
     const a=side<0?j:W-j
     let b=Y-3-(1-j/edge)*71-12*noise(j/13)
     box(a,b,1,Y-b,ink)
     if(R()>.64)pineTree(a,b+4,3+R()*22,'#0a1f32')
     for(let k=b+3;k<Y;k+=R()*9+2)box(a,k,2+R()*6,1+R()*4,R()>.4?'#17354a':'#0b2536')
    }
    for(let j=0;j<14;j++){
     let u=edge*R()*.72,a=side<0?u:W-u,b=Y-(1-u/edge)*68-R()*17
     leaves(a,b,5)
    }
   }
   for(let j=0;j<W*.022;j++){
    const a=R()*W*.24,b=104+R()*24
    box(a-1,b-3,11,6,ink);box(a,b,8,2,gold);box(a+3,b,1,2,ink)
   }
   const reflect=reflections(Y)
   const front=document.createElement('canvas')
   front.width=W;front.height=H
   const old=g.getImageData(0,0,W,H)
   g.fillStyle='black';g.fillRect(0,0,W,H);frameTrees()
   for(let j=0;j<2;j++){
    g.save()
    if(j){g.translate(W,0);g.scale(-1,1)}
    for(let k=0;k<13;k++){
     const a=R()*min(72,W*.15),b=R()*109+27
     line(0,b+10,a,b,ink,2);leaves(a,b,8)
    }
    g.restore()
   }
   const f=g.getImageData(0,0,W,H)
   for(let j=0;j<f.data.length;j+=4)if(!f.data[j])f.data[j+3]=0
   front.getContext('2d').putImageData(f,0,0);g.putImageData(old,0,0)
   return time=>{
    const drift=breeze*11
    for(const [a,b,l] of streams){
     for(let k=0;k<5;k++){
      const v=frac(time*(.61+.28*hash(a))+k/5+hash(a+4)),r=v*v
      box(a+drift*r,b+r*(l-10),1,2+8*v,k%2?'#e0fff1bc':'#397d9259')
     }
    }
    for(let j=0;j<89;j++){
     let v=frac(time*.65+hash(j))
     disk(A+(hash(j+71)-.5)*153*spread+drift+sin(time+j)*5,Y-12*v*hash(j+41),1+floor(v*6),'#d0fff33b')
    }
    for(let a=-8;a<W;a+=42){
     for(let i=0;i<42;i++){
      let r=abs(i-21),d=r>17?Y-bridge:23-sqrt(289-r*r)
      box(a+i,bridge,1,d,'#101d30')
      box(a+i,bridge+d-2,1,2,'#365060')
      if(r>=18)box(a+i,bridge,1,45,'#132133')
     }
     for(let j=0;j<6;j++)box(a+j*7,bridge-4,1,5,ink)
    }
    for(let a=0;a<W;a+=42){
     for(let k=0;k<7;k++){
      box(a-9+(k%2),bridge+9+5*k,3,1,'#25344a')
      box(a-13,bridge+42+k,12,1,'#101d30')
     }
     box(a-7,bridge+6,1,4,gold)
    }
    box(0,bridge,W,3,'#1a2635');box(0,bridge-4,W,1,'#5a4652')
    if(train){
     const engine=floor(frac(time/21+.33)*(W+340))-79
     for(let j=0;j<4;j++){
      const a=engine-j*37
      box(a-36,bridge-13,35,12,'#701f2c');box(a-36,bridge-14,35,2,ink)
      windowpane(a-33,bridge-10,28,4)
      box(a-36,bridge-4,35,1,'#f67137');box(a-37,bridge-2,37,2,ink)
     }
     box(engine,bridge-9,25,8,ink);box(engine,bridge-15,11,9,ink)
     windowpane(engine+2,bridge-12,6,4);box(engine+16,bridge-15,4,8,ink)
     for(let a=-141;a<24;a+=9){
      disk(engine+a,bridge-1,2,ink);box(engine+a+cos(time*8),bridge-1,1,1,'#95685b')
     }
     box(engine+2,bridge-9,3,3,gold);box(engine+13,bridge-7,11,1,'#c64634')
     box(engine+23,bridge-7,3,3,cream)
     for(let i=0;i<45;i++){
      let v=frac(i/45+time*.43)
      disk(engine+18-v*115,bridge-16-sqrt(v)*24+4*sin(v*12+time)+3*cos(i),floor(v*8)+1,'#aeccd12d')
     }
    }
    reflect(time)
    for(let j=0;j<52;j++)box(L-24+hash(j)*48+6*sin(j+time),Y+hash(j+30)*45,1+hash(j+2)*6,1,gold)
    if(boat){
     const a=W+40-frac(.31+time/32)*(W+80),b=158+sin(time*1.8)*1.3
     line(a,b-21,a,b,ink)
     for(let j=0;j<17;j++)box(a-j,b-20+j,j+1,1,j%5?'#db392a':'#ff8041')
     box(a-22,b,37,2,ink);box(a-19,b+2,32,2,'#9a3736');box(a+6,b-4,4,4,gold)
     for(let j=0;j<14;j++)box(a-17+7*sin(time+j),b+5+j,3+hash(j)*12,1,'#e9553580')
    }
    if(wildlife){
     for(let j=0;j<6;j++){
      const u=frac(time*.048+.4)*(W+190)-140+j*16,v=49+9*sin(time*.58+j*.5)
      box(u-2,v,7,1,cream);box(u+3,v-1,2,1,cream)
      for(let k of [-1,1])line(u,v,u+k*5,v+sin(time*6+j)*4,'#d7eee2')
     }
     for(let j=0;j<3;j++){
      const q=frac(time*.076+j*.34),u=W*(.15+.7*hash(j+seed)),v=174+6*j
      if(q<.09){
       const f=q/.09,a=u+f*32,b=v-52*f*(1-f)
       line(a,b,a-7,b+6-13*f,'#fff9cf',2)
       box(a,b,3,2,'#ff5935');box(a-3,b,2,2,'#ff5935')
      }else if(q<.16){
       const r=(q-.09)*130
       box(u+32-r,v,r*2,1,'#aecfcb')
      }
     }
    }
    g.drawImage(front,0,0)
   }
  }
  function supper(){
   const m=mid,Y=147,night='#15142b',wood='#682f37',peach='#fb8554'
   skyBands(['#171935','#925774','#ed9453'])
   for(let i=0;i<W;i+=22){
    let y0=16+R()*69
    box(i,y0,24,140,'#2c2241')
    for(let k=0;k<4;k++)for(let j=y0+6;j<Y;j+=7)box(i+k*5+2,j,3,4,R()>.72?'#bf6263':'#483052')
   }
   for(let side of [-1,1])for(let i=0;i<7;i++){
    let a=m+side*(122+i*53)-27,b=R()*56
    box(a,b,54,Y-b,night);box(a+3,b+7,48,Y-b-10,'#352438')
    for(let j=0;j<4;j++){
     box(a+3,b+j*25+4,47,2,ink)
     if(R()>.45)windowpane(a+7,b+j*25+8,36,10)
    }
    box(a,Y-25,54,25,night)
    box(a+5,b+17,5,44,'#fa3352')
    for(let j=0;j<6;j++)box(a+6,b+19+7*j,3,3,cream)
   }
   for(let a=-1;a<=1;a++)for(let j=0;j<W;j++)box(j,17+9*a+14*sin(j/90+a),1,1,ink)
   box(m-99,55,198,92,night)
   box(m-94,86,188,42,peach);box(m-35,90,87,33,'#ffd18c')
   for(let j=-4;j<=4;j++){
    const a=m+j*20
    box(a,89,2,36,wood);box(a,98,20,2,wood)
    for(let k=0;k<4;k++){box(a+3+k*4,93+R()*3,3,4,R()>.6?wood:'#416759')}
   }
   for(let i=-4;i<5;i++){
    let a=m+i*19
    box(a-8,120,16,4,cream);box(a-6,124,12,2,'#d57b58')
    box(a-8,133,16,3,'#b94038');box(a-6,136,2,11,wood);box(a+4,136,2,11,wood)
   }
   box(m-98,126,196,3,wood);box(m-98,126,196,1,gold)
   for(let j=-95;j<96;j++)box(m+j,46+abs(j)*.2,1,31-abs(j)*.2,j%4?'#25233c':'#534053')
   box(m-107,71,214,4,ink)
   box(m-43,51,86,17,night);box(m-42,52,84,15,'#b62540')
   g.fillStyle=cream;g.font='bold 12px monospace';g.fillText('NIGHT OWL',m-32,64)
   for(let i=-4;i<=4;i++){
    let a=m+i*21
    box(a-10,76,20,14,'#be333e');box(a-10,88,20,2,'#fc7050')
    for(let j=0;j<3;j++)box(a-3+j*3,80,1,6,cream)
   }
   for(let i of [-1,1]){
    box(m+i*95,66,5,81,wood);box(m+i*97,67,2,80,ink)
    for(let j=0;j<7;j++)box(m+i*83+j*2,97,1,28,wood)
   }
   const reflect=reflections(Y)
   return time=>{
    for(let i of [-1,1]){
     const a=m+i*72+sin(time*1.4+i)*3+breeze*8
     line(m+i*72,74,a,87,ink)
     disk(a,96,7,'#fe4333',10)
     for(let j=-3;j<=3;j++)box(a-6,96+j*2,13,1,'#b21934')
     disk(a,95,4,cream,6)
    }
    const cat=m+32
    disk(cat,119,7,ink,6);disk(cat-2,113,5,ink,4)
    for(let i of [-1,1]){
     line(cat-2+i*4,112,cat-2+i*5,107,ink,2)
     if(time%5>.23)box(cat-2+i*2,113,1,1,gold)
    }
    for(let i=0;i<14;i++)box(cat+5+i,122-abs(sin(.16*i+time))*i*.5,3,2,ink)
    for(let i=-3;i<4;i++)for(let j=0;j<14;j++){
     let q=frac(time*.51+j/14+i*.3)
     box(m+i*19+q*sin(q*8+time)*6,120-26*q,2+q*4,2,'#fff8da89')
    }
    reflect(time)
    for(let j=0;j<W*1.16;j++){
     let b=frac(hash(j)+time*(.85+.56*hash(j+2)))*213-13
     line(hash(j+190)*W-(b-100)*.1,b,hash(j+190)*W-(b-100)*.1-1,b+6,'#d8e6ff42')
     if(j%8===0)box(hash(j)*W,151+hash(j+2)*40,1+5*frac(time*2+j*.7),1,'#ffd59988')
    }
   }
  }
  function beacon(){
   skyBands(['#322752','#b85765','#ffa259','#ffdf93'])
   disk(mid*.7,83,30,'#ffe899')
   for(let i=0;i<150;i++)box(R()*W,R()*92,3+R()*53,1+R()*2,'#ffb47642')
   woods(125,41,'#733d57',0)
   const A=mid+floor(min(65,W*.19)),Y=121
   for(let i=0;i<60;i++){
    const d=8+floor(i*.11)
    box(A-d,39+i,2*d,1,i%30<15?'#ffe1ac':'#b62e33')
    box(A,39+i,d,1,i%30<15?'#996069':'#66223d')
   }
   box(A-13,37,26,3,ink);box(A-8,26,16,11,ink);windowpane(A-6,28,12,7)
   for(let i=0;i<8;i++)box(A-i-3,18+i,6+i*2,1,ink)
   line(A,10,A,18,ink)
   for(let j=0;j<3;j++)box(A-3,49+j*15,4,6,ink)
   for(let j=-86;j<90;j++){
    const a=A+j,b=85+abs(j)*.39+9*noise(j/9)+2*R()
    if(b>Y)continue
    box(a,b,1,Y-b,ink);box(a,b,1,min(Y-b,4+noise(j/5)*11),'#633044')
    if(j%4)box(a,b,1,1,'#fb8654')
   }
   box(A+17,83,23,28,'#49253d');windowpane(A+20,86,15,7)
   for(let j=0;j<11;j++)box(A+29-j,72+j,1+j*2,2,ink)
   return time=>{
    let len=cos(time*.81+breeze)*W
    for(let j=0;j<abs(len);j++){
     let l=1+j*.105
     box(A+Math.sign(len)*j,31-l,1,2*l,'#ffeb9555')
    }
    disk(A,31,3,cream)
    box(0,Y,W,H,'#202342')
    for(let j=0;j<10;j++){
     let b=Y+j*7
     for(let i=0;i<W;i++){
      let v=sin(i*.064-time*1.52+j)+.49*sin(i*.11+time*2+j*3)
      let a=b+(1+j*.42)*v
      box(i,a,1,16,j%2?'#273052':'#39284a')
      box(i,a,1,1,v<-.76?'#ffcc9a':'#8d586c')
      if(v<-.39&&hash(i+131*j)>.74)box(i,a+1,3,1,'#a9838799')
      if(abs(i-mid*.7)<hash(i+j)*42&&v<.25)box(i,a+2,2,1,gold)
     }
    }
    for(let i=0;i<8;i++){
     let a=frac(time*.028+.13)*W+i*13,b=42+sin(time+i*.6)*9
     for(let s of [-1,1])line(a,b,a+4*s,b+3*sin(time*5+i),ink)
    }
   }
  }
  const render=({falls:ravine,supper,beacon})[scene]()
  const backdrop=document.createElement('canvas')
  backdrop.width=W;backdrop.height=H;backdrop.getContext('2d').drawImage(layer,0,0)
  let previous=-1
  return ()=>{
   const tick=floor(t*20)
   if(previous!==tick){
    g.drawImage(backdrop,0,0);render(tick/20);previous=tick
   }
   c.imageSmoothingEnabled=false;c.drawImage(layer,0,0,w+.5,h+.5)
  }
 }

 function stipple(R){
  // Quantize in a stable logical grid so the screen pattern cannot swim.
  const H=204,W=Math.ceil(w*H/h),layer=document.createElement('canvas')
  layer.width=W;layer.height=H
  const g=layer.getContext('2d'),image=g.createImageData(W,H),data=new Uint32Array(image.data.buffer)
  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
  const colors=(scene==='saturn'?['0a0c15','211c34','5e4c74','ba8391','ffd197','fff4d9']:['f6ecd0','dcae85','a45138','47293a','102434','081723'])
   .map(s=>parseInt('ff'+s.slice(4)+s.slice(2,4)+s.slice(0,2),16))
  const center=W*.5,phase=R()*6,stars=Array.from({length:W},()=>[floor(R()*W),floor(R()*H),R()*6])
  const plot=(i,j,v)=>{data[j*W+i]=colors[max(0,min(5,floor(v*5+bayer[(j%4)*4+i%4]/16)))]}
  let lastTick=-1
  function planet(){
   const a=center,b=H*.48,r=min(W*.245,64),angle=-.29+breeze*.28,s=sin(angle),q=cos(angle)
   data.fill(colors[0])
   for(const [u,v,k] of stars){
    const bright=floor(2.5+1.5*sin(k+t*.8))
    data[u+v*W]=colors[bright]
    if(k<.13){data[u+v*W+1]=colors[2];data[u+(v-1)*W]=colors[2]}
   }
   for(let j=0;j<H;j++)for(let i=max(0,floor(a-r*2.31));i<min(W,a+2.31*r);i++){
    const u=((i-a)*q+(j-b)*s)/r,v=(-(i-a)*s+(j-b)*q)/r
    const d=u*u+v*v,rho=sqrt(u*u+v*v*32)
    let light=0
    if(d<1){
     const z=sqrt(1-d)
     const bands=v*54+sin(18*v+phase)+.62*sin(8*u+3*v+t*.52)+sin(t*.48+z*4)
     light=.092+pow(max(0,z*.46-u*.62-v*.58),.72)*(.84+.087*sin(bands)+.052*sin(bands*2.7)+.043*cos(bands*6))
     if(v>.12&&v<.22&&u>.15)light*=.46
     light+=.28*pow(d,16)
    }else if(d<1.22)light=.27*exp(-(d-1)*19)
    if(rho>1.23&&rho<2.25&&(d>1||v>0)&&!(rho>1.8&&rho<1.86)){
     light=(.56+.14*sin(rho*124)+.13*cos(rho*35)+.11*sin(rho*302))*(u>.78&&v>0?.45:1)
    }
    if(light>0)plot(i,j,light)
   }
   const m=t*.29+phase
   if(sin(m)>0||abs(cos(m))>.58){
    const X=floor(a+r*1.64*cos(m)),Y=floor(b+r*(-.72+.3*sin(m)))
    for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(i*i+j*j<36)plot(i+X,j+Y,.65-i*.09-j*.045)
   }
   for(let k=0;k<3;k++)for(let i=0;i<W;i++){
    let height=floor(H-18+k*13-38*noise(i/54,seed+k)-9*noise(i/8,k)-3*hash(i))
    for(let j=height;j<H;j++)plot(i,j,(2-k)*.17+.17*exp(-(j-height)*.24))
   }
  }
  function dunes(){
   const sun=center+min(70,W*.22),b=77+8*sin(t*.16+phase)

   for(let i=0;i<W;i++){
    const u=i-center

    for(let j=0;j<5;j++){
     let z=sin(u/(53+j*13)+j*3.1+phase+t*.061*(1+j))
     let v=floor(91+23*j+z*(13+j*3)+14*sin(.02*u+j*2.1)+5*noise(i/18,j))

     if(j===0)for(let k=0;k<v;k++){
      const d=(sun-i)**2+(b-k)**2
      plot(i,k,d<36**2?.44+.014*sin(k*1.6):.18*(1-k/110)+.054*noise(i*.008+t*.04,k*.12))
     }
     let limit=j===4?H:min(H,v+88)
     for(let k=max(0,v);k<limit;k++){
      const d=k-v
      plot(i,k,.16+j*.159+.15*z+.22*(1-exp(-d*.076))-.11*cos(.88*d+.07*u+t*.14)*exp(-d*.06))
     }

    }
   }
   const X=floor(center+sin(t*.24)*min(96,W*.26)+breeze*30),Y=49+floor(sin(t*.67)*6)
   g.putImageData(image,0,0)
   const pixel=(u,v,l,d)=>{g.fillStyle='#122132';g.fillRect(floor(u),floor(v),l,d)}
   // A migrating flock banks over the successive dune crests.
   for(let i=-4;i<=4;i++){
    const u=X+i*13,v=Y+abs(i)*4+sin(i+t)*3
    for(let j=-5;j<=5;j++)pixel(u+j,v+sin(i+3*t)*abs(j)*.7-.12*abs(j),1,abs(j)<3?2:1)
   }
  }
  return ()=>{
   let tick=floor(t*18)
   if(lastTick!==tick){
    if(scene==='saturn'){planet();g.putImageData(image,0,0)}
    else dunes()
    lastTick=tick
   }
   c.imageSmoothingEnabled=false;c.drawImage(layer,0,0,w+.5,h+.5)
  }
 }

 function typeField(R){
  const cols=min(205,max(67,floor(w/7))),step=w/cols,rows=Math.ceil(h/(step*1.68))
  const ink=scene==='luna'?['#081714','#17352c','#326853','#72b589','#bef1ae','#ffefae','#ffffff']:
   scene==='terminal'?['#06120f','#10382a','#1c6449','#36b876','#63f9a7','#ceffc1','#fff5d7']:
   ['#110f16','#382133','#813745','#dc5646','#ff964c','#ffd48b','#fff3c4']
  const chars=' .,:;~^*+!=oxv%#$@MW/\\|_-(){}<>0123456789ABCDEF'
  const sheet=document.createElement('canvas'),size=24
  sheet.width=chars.length*size;sheet.height=ink.length*40
  const ctx=sheet.getContext('2d')
  ctx.font='bold 35px monospace';ctx.textAlign='center'
  ink.forEach((col,i)=>{ctx.fillStyle=col;for(let j=0;j<chars.length;j++)ctx.fillText(chars[j],j*size+12,i*40+31)})
  const put=(i,j,k,a)=>c.drawImage(sheet,k*size,40*a,size,40,i*step,j*step*1.68,step,step*1.68)
  const phase=R()*6,streams=Array.from({length:cols},()=>[R()*rows,1+R()*4])
  const mask=document.createElement('canvas');mask.width=cols;mask.height=rows
  const pen=mask.getContext('2d')
  pen.textAlign='center';pen.textBaseline='middle';pen.font='900 '+floor(rows*.63)+'px Arial'
  pen.fillText(text,cols/2,rows*.46,cols*.88)
  const letter=pen.getImageData(0,0,cols,rows).data
  return ()=>{
   rect(0,0,w+1,h,ink[0])
   const px=focus()*cols,py=y<0?rows*.44:y/h*rows
   if(scene==='contour'){
    for(let i=0;i<cols;i++){
     const u=(i-cols*.5)/cols
     let limit=rows
     for(let j=13;j>=0;j--){
      const value=noise(u*5+seed+j*.26,t*.11+j*.12)+.23*noise(21*u+j*.12,t*.165)
      const a=floor(rows*(.56+j*.036-value*.42)+2*sin(u*16+t+j*.82)-3*breeze*u)
      for(let k=a;k<limit;k++){
       let b=k-a
       if(b<5)put(i,k,b===0?14+floor(value*3):max(1,11-2*b),b===0?max(2,6-floor(j/3)):max(1,4-b))
      }
      limit=min(limit,a)
     }
     for(let j=0;j<limit;j++){
      const d=hypot((i-px)*step,(j-(y<0?rows*.275:py))*step*1.68)
      if(d<min(89,w*.185))put(i,j,j%3?17:12,5)
      else if(hash(j*433+i+seed)>.982)put(i,j,7,3)
     }
    }
    return
   }
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const id=j*cols+i,dist=hypot(i-px,1.68*(j-py))
    if(scene==='terminal'){
     const [start,rate]=streams[i],trail=frac((start+t*rate-j)/rows)
     const on=letter[id*4+3]>80
     const k=floor(31+hash(id+floor(t*rate*.63))*16)
     if(on)put(i,j,k,dist<9?6:4+floor(1.2+.55*sin(t*1.7+i*.15)))
     else if(trail<.55||dist<9)put(i,j,k,dist<9?3:1+floor(3*exp(-trail*10)))
     else if(id%9===0)put(i,j,1,1)
    }else{
     const v=(j/rows-.493)*2.37+.038*sin(t*1.2)
     const u=(i/cols-.5)*2.5-breeze*.22
     const l=abs(u)/(.87+.12*cos(t*1.57+phase+v*.7))
     const angle=Math.atan2(v,l),r=hypot(l,v)
     let edge=.91+.28*cos(4*angle+1.94)+.062*sin(13*angle)-.22*max(0,v)
     const eye=hypot(l-.59,v+.38),spot=hypot(l-.36,v-.37)
     const vein=sin(angle*23+2*cos(5*r))
     let light=.32+.29*sin(14*r+2*vein)+.17*cos(32*r)+.17*sin(phase+t+v*7)
     if(abs(vein)<.17)light=.85
     if(abs(edge-r)<.065)light=.76
     if(eye<.177||spot<.128)light=.58+.56*cos(42*min(eye,spot))
     if(r>edge||l<.09&&v<-.12||v>.45&&l<.19)light=0
     if(abs(u)<.037&&abs(v)<.46)light=.72+.19*cos(v*34)
     if(v<-.4&&v>-.86&&abs(abs(u)-.76*(v+.4)**2)<1.48/cols)light=.93
     if(light>0)put(i,j,min(19,2+floor(light*15)),min(6,2+floor(light*4)))
     else if(hash(id+seed)>.974)put(i,j,hash(id)>.6?1:7,1+floor(1.45+sin(t+id)))
    }
   }
  }
 }

 function knot(R){
  sky('#131417','#252326','#101012')
  const phase=R()*tau
  return ()=>{
   const a=t*.42+wind()*2,p=phase+t*.34+(y<0?0:y*.009)
   const curve=u=>{
    const r=125+56*cos(3*u),b=r*cos(2*u),d=r*sin(2*u),z=67*sin(3*u)
    const m=b*cos(a)-d*sin(a),n=b*sin(a)+d*cos(a)
    return [w/2+1.3*m,220+n*cos(p)+z*sin(p),z*cos(p)-n*sin(p)]
   }
   const points=series(224,i=>curve(i*tau/224))
   const loops=points.map(([u,v,z],i)=>{
    const [b,d,e]=points[(i+1)%points.length],angle=Math.atan2(d-v,b-u)
    return [u,v,z,angle,abs(e-z)/hypot(b-u,d-v,e-z)]
   }).sort((a,b)=>a[2]-b[2])
   for(const [u,v,z,q,k] of loops){
    local(u,v,q,1,()=>{
     oval(0,0,35,'#141719',max(.1,k*35),PI/2)
     rim(0,0,max(.2,35*k),'hsl('+(37+z*.09)+' 83% '+(61+z*.17)+'%)',1.35,35)
    })
   }
  }
 }
 function orrery(R){
  sky('#201310','#422f23','#16100e');stars(R)
  const a=w*.5
  const rings=series(8,i=>[50+pow(i,1.5)*31,R()*tau,5+R()*12])
  for(const [r] of rings)rim(a,223,r,'#e7c58280',1,r*.58)
  for(let i=0;i<180;i++){
   const u=tau*i/180
   path([a+200*cos(u),223+116*sin(u),a+210*cos(u),223+123*sin(u)],'#e5ba6c87',1)
  }
  let phase=0
  return ()=>{
   phase+=dt*(x<0?1:2+7*focus())
   local(a,223,t*.08,1,()=>{
    for(let j=0;j<36;j++)local(0,0,j*tau/36,1,()=>path([-3,33,0,j%2?47:60,3,33],'#ffc74a'))
   })
   glow(a,223,107,'#ff9a16');sphere(a,223,35,'#fffbd3','#ffc345','#c65516')
   for(const [i,[r,k,size]] of rings.entries()){
    const q=k+phase*(.91/(1+i*.8)),u=a+r*cos(q),v=223+r*.58*sin(q)
    path([a,223,u,v],'#ffda8a69',1)
    sphere(u,v,size,'#fff0ba',i%2?'#5b928d':'#da6833','#130d0c')
    if(i===3)rim(u,v,size*1.92,'#ffda99',2,5)
   }
  }
 }
 function arcade(R){
  sky('#ffb772','#ffe593')
  for(let j=0;j<w/150;j++){
   const a=R()*w,b=R()*110
   rect(a,b+21,116,19,'#fff8db');rect(a+22,b,50,25,'#fff8db')
  }
  for(let i=0;i<w;i+=12){
   const b=12*floor((204+93*noise(i/133,seed))/12)
   rect(i,b,12,460-b,'#a8b953');rect(i,b+54,12,460-b,'#498655')
  }
  let v=344,vy=0,hit=0
  const sprite=['  ###    ##',' ##########','###OO####O#','####O####O#',' ######### ','  #######  ','  ##   ##  ']
  return ()=>{
   const u=w*.31
   if(tap!==hit||v===344&&sin(t*3)>.97){if(v===344)vy=-670;hit=tap}
   vy+=dt*1490;v=min(344,v+dt*vy);if(v===344)vy=0
   rect(0,344,w,116,'#522d25')
   for(let i=-64;i<w;i+=64){
    const a=i-(t*152)%64
    rect(a,344,63,13,'#faac31');rect(a,357,63,22,'#bb5526');rect(a+8,361,22,6,'#f57d29')
   }
   for(let j=0;j<5;j++){
    const a=frac(j*.2-t*.14)*w,b=202+22*sin(j*3+t)
    oval(a,b,abs(cos(t*4+j))*13+2,'#ffcc00',17);rim(a,b,abs(cos(t*4+j))*13+2,'#a84c16',3,17)
   }
   sprite.forEach((row,j)=>[...row].forEach((z,i)=>{
    if(z!==' ')rect(u+i*8,v-56+j*8+(j===6&&i<5?sin(18*t)*6:0),8,8,z==='O'?'#fffac0':'#291e21')
   }))
  }
 }
 function press(R){
  rect(0,0,w,h,'#f2e9cc')
  const n=Math.ceil(w/244),phase=R()*6
  grain(R,w*64)
  return ()=>{
   c.save();c.globalCompositeOperation='multiply'
   for(let i=0;i<n;i++)local((i+.5)*w/n,235,0,min(1,w/n/215),()=>{
    for(let j=0;j<3;j++){
     const q=t*.47+phase+i*1.8+j*.7
     local((j-1)*wind()*49+cos(q)*24,sin(q)*46,sin(q)*.84,1,()=>{
      const color=['#ff4727','#ffc426','#16757a'][j]
      if(i%3===0)oval(0,0,102,color)
      if(i%3===1)rect(-68,-128,136,256,color)
      if(i%3===2)for(let z=0;z<6;z++)rim(0,0,23+17*z,color,9)
     })
    }
   })
   c.restore()
  }
 }
 function chart(R){
  sky('#071221','#102e35','#090e1a')
  stars(R,w*1.8)
  const nodes=series(w/19,()=>[R()*w,R()*h,R()*4+1])
  return ()=>{
   const dots=nodes.map(([a,b,r])=>[a+24*sin(t*.5+b),b+23*cos(t*.65+a),r])
   if(x>=0)dots.push([x,y,8])
   for(const [i,[u,v,r]] of dots.entries()){
    for(let j=0;j<i;j++){
     const [a,b]=dots[j],d=hypot(a-u,b-v)
     if(d<(r===8?208:115)){
      c.globalAlpha=unit(1-d/(r===8?208:115))
      path([a,b,u,v],r===8?'#ffd978':'#bdeeed',1.2)
     }
    }
    c.globalAlpha=1;glow(u,v,r*5,'#b6fff579');oval(u,v,r*.51,'#fffedf')
    path([u-r*2,v,u+r*2,v,u,v,u,v+r*2,u,v-r*2],'#fffedf9d',.8)
   }
  }
 }
 function glass(R){
  rect(0,0,w,h,'#151519')
  const col=['#d74b28','#c22e27','#0d7978','#ea8d25','#fad15b','#197d95']
  for(let i=0;i<w+60;i+=53)for(let j=0;j<530;j+=76){
   path([i-24,j,i,j-35,i+24,j,i,j+35],col[floor(R()*6)]);rim(i,j,9,'#261915',3,17)
  }
  for(let i=-floor(w/428);i<=floor(w/428);i++)local(w*.5+i*431,230,0,1,()=>{
   oval(0,0,212,'#151519');rim(0,0,200,'#e7aa3c',4)
   for(let j=0;j<24;j++)local(0,0,j*PI/12,1,()=>{
    path([-21,164,0,62,21,164,0,193],col[j%6]);oval(0,144,10,'#ecae40',28)
    oval(0,152,7,'#992418',12)
   })
   for(let j=0;j<12;j++)local(0,0,j*PI/6,1,()=>oval(0,56,10,'#e2452b',29))
   oval(0,0,25,'#ffd971')
  })
  grain(R,w*78)
  return ()=>{
   c.save();c.globalCompositeOperation='screen'
   const u=x<0?w*(.5+.38*sin(t*.5)):x
   glow(u,y<0?211:y,295,'#fff9b8ce')
   for(let j=0;j<170;j++)oval(hash(j)*w,frac(hash(j+7)-t*.071)*h,hash(j+18)*2,'#ffe59cb5')
   c.restore()
  }
 }
 function festival(R){
  sky('#0a111a','#34182b','#bf523f')
  stars(R)
  for(let i=0;i<w;i+=17){
   const v=340+R()*94
   rect(i,v,18,460-v,'#14121b')
   for(let j=v+6;j<460;j+=11)if(R()>.45)rect(i+5,j,4,6,'#ffc26e')
  }
  let hit=0,bursts=series(5,i=>[R()*w,R()*130+69,-i*.54,i])
  return ()=>{
   if(tap!==hit){bursts.push([x,y,t,tap]);if(bursts.length>12)bursts.splice(5,1);hit=tap}
   for(const b of bursts){
    let [u,v,start,k]=b,q=t-start
    if(q>2.7){
     if(bursts.indexOf(b)<5){b[2]=t+.31;b[0]=R()*w;b[3]++}
     continue
    }
    if(q<0){path([u,v-900*q,u,v-900*q+37],'#ffeac8',2);continue}
    const col=['#ffb42e','#ff5683','#82ffd3','#fff2b4','#ee673d'][k%5]
    c.globalAlpha=unit(1-q/2.4);glow(u,v,98,col+'55')
    for(let i=0;i<124;i++){
     const angle=i*2.4,z=62+hash(i+17*k)*107
     const point=m=>[u+cos(angle)*z*(1-exp(-2*m)),v+sin(angle)*z*(1-exp(-2*m))+43*m*m]
     const [a,d]=point(q)
     path([...point(max(0,q-.094)),a,d],col,1.5);oval(a,d,1.65,'#ffefbf')
    }
    c.globalAlpha=1
   }
  }
 }
 function signature(R){
  rect(0,0,w,h,'#101010')
  const mask=document.createElement('canvas')
  mask.width=Math.ceil(w);mask.height=460
  const ctx=mask.getContext('2d')
  ctx.font='bold 320px Arial'
  const font=min(356,320*w*.875/ctx.measureText(text).width)
  ctx.font='bold '+font+'px Arial';ctx.textAlign='center'
  ctx.fillText(text,w/2,206+font*.335)
  const data=ctx.getImageData(0,0,mask.width,h).data,dots=[]
  const step=max(1.15,min(w/191,font/28,8))
  for(let j=0;j<460;j+=step)for(let i=0;i<w;i+=step){
   const on=data[(floor(j)*mask.width+floor(i))*4+3]>100
   if(!on&&R()>min(.015,.0007*step*step))continue
   dots.push({i,j,on,q:R(),u:i,v:j,du:0,dv:0})
  }
  return ()=>{
   for(const p of dots){
    const k=near(p.i,p.j,min(110,w*.17)),f=(3+p.q*5)*k
    const a=p.i+(p.i-x)*f*.44,b=p.j+(p.j-y)*f*.44+sin(p.i*.009+t*2)*(p.on?5:14)
    const d=min(dt,.04)
    p.du=(p.du+(a-p.u)*d*154)*exp(-d*14)
    p.dv=(p.dv+(b-p.v)*d*154)*exp(-d*14)
    p.u+=p.du*d;p.v+=p.dv*d
    const l=step*(.38+.42*p.q)
    c.globalAlpha=p.on?.67+.28*cos(t*2-p.i*.012+p.q*2):.32
    rect(p.u,p.v,l,l,k>.21?'#ffaa4d':'#fff8e8')
   }
   c.globalAlpha=1
  }
 }
 function atlas(R){
  rect(0,0,w,h,'#090f19')
  for(let i=0;i<230;i++)rect(R()*w,R()*h,2,2,'#adcfeb95')
  const a=w*.5,r=min(max(330,w*.61),825),b=r+91,s=max(3,w/204)
  glow(a,150,r*.73,'#225ea751')
  const map=[],tex=series(128,j=>series(512,i=>{
   const k=i/512*tau
   let m=0
   for(let n=1;n<=8;n*=2)m+=noise((cos(k)*6+j/16)*n,(sin(k)*6+j/27+seed)*n)/n
   return m
  }))
  for(let j=32;j<460;j+=s)for(let i=0;i<w;i+=s){
   const u=(i-a)/r,v=(j-b)/r,d=1-u*u-v*v
   if(d<-.074)continue
   const z=sqrt(max(0,d)),lat=floor(125*unit((v+1)*min(2,r/370)))
   map.push([i,j,z,d,lat,Math.atan2(u,z)/tau,hash(i+j*3)])
  }
  let q=0
  return ()=>{
   q+=dt*(.017+wind()*.16)
   for(const [i,j,z,d,lat,u,m] of map){
    const f=tex[lat][floor(512*frac(u+q))]
    const density=unit((460-j)/146)*unit(1+d*14)
    if(m>density+.05)continue
    const l=s*(d<0?.48:.92)*(.64+.4*density)
    rect(i,j,l,l,d<0?'#90d6fc':z<.17?'#e6fcff':f>1.19?'#abe2eb':f>1.07?'#549ed0':f>.92?'#306ca0':'#244375')
   }
   local(a+min(w*.38,r*.61)*cos(t*.26+2),61+29*sin(t*.45),.3+t*.16,1,()=>{
    rect(-32,-8,64,16,'#9abacc')
    for(let i=-3;i<=3;i++)rect(i*9-4,-7,8,14,'#234872')
    rect(-7,-12,14,24,'#ffc974');oval(0,-15,5,'#fcfef3')
   })
  }
 }
 function hollow(R){
  sky('#8dbab3','#ffe3a7','#aca369','#344d36')
  const a=w*.5
  glow(a,130,310,'#fff4c9')
  ridge(282,109,'#91a792');ridge(326,97,'#667e65')
  for(let i=0;i<w;i+=13)pine(i,343,40+R()*102,'#516852')
  for(let i=0;i<10;i++){
   const u=R()*w,b=268+R()*73
   rect(u,b,52,44,'#b29064');path([u-6,b,u+26,b-32,u+58,b],'#7a4c37')
   rect(u+12,b+12,9,16,'#ffda7d')
  }
  ridge(398,51,'#54632c')
  rect(0,380,w,80,'#365750')
  for(let i=0;i<450;i++)rect(R()*w,382+R()*78,4+R()*75,2,'#ffeca04a')
  function foliage(u,v,r){
   for(let j=0;j<78;j++){
    const q=R()*tau,d=r*sqrt(R()),b=v+d*sin(q)
    const col=['#182f2b','#294537','#4d623e','#687536'][floor(unit(.43-(b-v)/r*.42+R()*.23)*3.99)]
    oval(u+d*cos(q),b,6+R()*16,col,6+R()*12)
   }
  }
  for(const k of [-1,1]){
   const u=a+k*w*.39
   for(let j=0;j<12;j++){
    const b=u+k*(j*4-24)
    path([b-7,0,b+22,130,b-5,294,b+R()*39,393,b-31,392,b-16,301,b+4,118],['#1d2724','#443329','#543f30'][floor(R()*3)])
   }
   path([u,258,u-k*67,118,u-k*140,32,u-k*106,99,u-k*11,160],'#352b25')
   for(let j=0;j<23;j++)foliage(u+k*(R()-.63)*w*.41,R()*85-44,38+R()*64)
   for(let j=0;j<15;j++)foliage(u+k*(R()-.5)*w*.34,389+R()*37,19+R()*35)
  }
  local(a-38,365,0,1,()=>{
   rect(-72,-135,146,143,'#b98c5b')
   for(let i=-70;i<75;i+=12)rect(i,-125,3,126,'#986142')
   rect(-41,-198,24,61,'#6e4133')
   path([-93,-113,0,-202,94,-113],'#582f22')
   for(let i=0;i<10;i++){
    const r=i*9+7
    for(let j=-r;j<r;j+=12)rect(j,-204+i*9,11,7,R()>.42?'#9e4322':'#ca6530')
   }
   rect(-85,-117,172,9,'#412b20')
   for(let i=-1;i<=1;i++){
    rect(i*61-4,-106,8,117,'#533521')
    rect(-71,i*49-43,144,6,'#533521')
   }
   rect(-52,-38,31,46,'#342a23')
   for(let i=0;i<4;i++)rect(-49+13*(i%2),-84+floor(i/2)*16,11,14,'#ffda71')
   glow(-37,-69,51,'#ffad3d92')
  })
  grain(R)
  let angle=0
  return ()=>{
   angle+=dt*(.21+focus()*.87)
   for(let i=0;i<34;i++){
    const q=frac(hash(i)+.17*t)
    oval(a-79+q*41+sin(t+q*6)*11,163-q*99,3+q*15,'#fdf9db2b')
   }
   const u=a+61
   local(u,307,angle,1,()=>{
    for(let j=0;j<16;j++)local(0,0,j*PI/8,1,()=>{
     rect(-4,0,8,75,'#573222');rect(-2,0,3,71,'#bf8748')
     rect(-6,67,12,14,'#5c341e');rect(-6,67,3,14,'#eda652')
    })
    rim(0,0,68,'#48281b',11);rim(0,0,66,'#bb7841',4)
    sphere(0,0,16,'#ffe090','#9c5b2e','#372522')
   })
   for(let j=0;j<90;j++){
    const q=frac(t*(.9+focus())+hash(j))
    rect(u+sin(j)*q*81,382-q*(1-q)*hash(j+4)*83,3,3,'#e2f9d6bc')
   }
   for(let j=0;j<24;j++){
    const b=hash(j)*w,d=271+sin(j)*98+sin(t+j)*16
    glow(b,d,8,'#ffd047aa');oval(b,d,1.6,'#fff7ab')
   }
  }
 }
 function postcard(R){
  rect(0,0,w,h,'#fff0c9')
  const size=85
  for(let i=0;i<w+size;i+=size)for(let j=0;j<540;j+=size)if((i+j)%170===0){
   poly(48,k=>{
    const q=k/12,d=(q%1)*size
    return [i+(q<1?d:q<2?size:q<3?size-d:0)+R()*3,j+(q<1?0:q<2?d:q<3?size:size-d)+R()*3]
   },'#ffb392')
  }
  grain(R,w*80)
  const font=min(226,w*1.56/max(2,text.length))
  c.font='italic '+font+'px Georgia';c.textAlign='center';c.fillStyle='#271810'
  c.fillText(text,w/2,211+font*.3,w*.81)
  return ()=>{
   for(let i=0;i<7;i++){
    const a=w*[.08,.25,.63,.91,.1,.53,.82][i],b=[112,346,56,320,49,361,356][i]
    const d=near(a,b,98)
    local(a+(a-x)*d,(b<211?min(155-font*.37,b):max(252+font*.37,b))+sin(t+i)*6+(b-y)*d*.25,t*(i%2?.15:-.23),(.6+hash(i)*.6)*min(1,w/760),()=>{
     for(let j=0;j<6;j++)oval(22*sin(j*PI/3),22*cos(j*PI/3),12,['#f65429','#237953','#f9de37','#faf8e9'][i%4],22,-j*PI/3)
     oval(0,0,9,'#382a1b')
    })
   }
  }
 }
 function lanterns(R){
  sky('#130f1d','#421923','#bc4528')
  stars(R)
  ridge(386,91,'#632327');ridge(442,84,'#361521')
  for(let i=0;i<w;i+=14){
   const v=393+R()*44
   rect(i,v,15,70,'#140f1a');path([i-3,v,i+7,v-10,i+18,v],'#140f1a')
   if(R()>.36)rect(i+6,v+5,3,6,'#ffa55a')
  }
  const lights=series(max(45,w/12),i=>({a:R()*w,k:R(),s:.12+Math.pow(R(),5)*1.32,i,offset:0}))
  lights.sort((a,b)=>a.s-b.s)
  return ()=>{
   for(const p of lights){
    const {a,k,s,i}=p,v=516-frac(k+t*(.02+.035*s))*655
    p.offset+=((x-a)*near(a,v,169)*.68-p.offset)*min(1,dt*3)
    const u=a+sin(k*51+t*.85)*24+p.offset
    local(u,v,sin(i+t)*.13,s,()=>{
     glow(0,0,100,'#ff470a79')
     const g=c.createLinearGradient(0,-58,0,0)
     ;['#a61e0c','#fb5513','#ff9b1d','#fff39c'].forEach((col,j)=>g.addColorStop(j/3,col))
     path([-17,0,-26,-42,-21,-58,21,-58,26,-42,17,0],g)
     for(let j=-2;j<=2;j++)path([j*7,0,j*11,-42,j*9,-58],'#8e24164d',1.2)
     oval(0,-58,21,'#ff7322',4);oval(0,0,17,'#84300c',4)
     oval(0,-3,5,'#fff8ce',7+2*sin(t*9+i))
     glow(0,-5,23,'#ffe082')
    })
   }
  }
 }
 function ribbon(R){
  rect(0,0,w,h,'#090907')
  const k=R()*6
  const g=c.createLinearGradient(0,0,w,h)
  ;['#ea390c','#ffb53d','#fffacb','#76ecb9','#029f93'].forEach((col,i)=>g.addColorStop(i/4,col))
  return ()=>{
   const n=Math.ceil(w/10)
   c.globalCompositeOperation='lighter'
   for(let j=0;j<72;j++){
    const p=[],q=j/71
    for(let i=0;i<=n;i++){
     const a=i*w/n,u=i/n*tau,z=sin(u*1.4+t*.83+q*2+k),b=225+z*82+cos(u*2.2-q*3-t*.62)*68
     p.push(a,b+(y-b)*near(a,b,164)*.93)
    }
    c.globalAlpha=.38+.28*cos(j*.15)
    path(p,g,j%9===0?2:1)
    if(j%7===0){
     c.globalAlpha=.055;path(p,g,18)
     const m=floor(frac(t*.14+hash(j))*n)*2
     glow(p[m],p[m+1],21,'#ffea98')
    }
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over'
  }
 }
 function blueprint(R){
  rect(0,0,w,h,'#ebe9db')
  for(let i=0;i<w;i+=18)rect(i,0,.75,h,'#49452d26')
  for(let j=0;j<h;j+=18)rect(0,j,w,.75,'#49452d26')
  grain(R)
  c.font='bold 300px Arial'
  const size=min(304,300*w*.81/c.measureText(text).width)
  c.font='bold '+size+'px Arial';c.textAlign='center'
  const b=214+size*.32
  c.strokeStyle='#26251d';c.lineWidth=1.4;c.strokeText(text,w/2,b)
  for(const j of [b,b-size*.7,b+size*.18])rect(0,j,w,.8,'#1f251d8c')
  for(let i=0;i<text.length;i++){
   const a=w/2-c.measureText(text).width/2+c.measureText(text.slice(0,i)).width
   rect(a,37,.8,343,'#1a241975')
   rim(a,b,5,'#42351f')
  }
  return ()=>{
   const u=x<0?w*(.5+.34*sin(t*.72)):x,v=y<0?212:y,r=min(w*.24,133)
   c.save();c.beginPath();c.arc(u,v,r,0,tau);c.clip()
   rect(0,0,w,h,'#ff571c')
   c.font='bold '+size+'px Arial';c.fillStyle='#211e18';c.textAlign='center';c.fillText(text,w/2,b)
   c.restore()
   rim(u,v,r+5,'#fc5212');path([u,0,u,h],'#f84a1680',1)
   path([0,v,w,v],'#f84a1680',1)
  }
 }
 function resize(){
  const {width,height}=host.getBoundingClientRect()
  if(!width||!height)return
  w=width*h/height;scale=min(devicePixelRatio*height/h,3840/w,2.5)
  c=canvas();base=c.canvas
  let n=Number(seed)*139
  draw=({coast,timber,shoal,prairie,metro,orbit,relief,abyss,mesa,signal,embers,aurora,tempest,tideline,eclipse,falls:pixels,rally,pagoda,mills,regatta,chalet,airshow,viaduct,fair,record,keys,billiards,pendula,rope,mercury,wax,fabric,sand,prism,grove,wings,pond,silk,seeds,cavern,cranes,terminal:typeField,knot,orrery,arcade,press,chart,glass,festival,signature,atlas,hollow,postcard,lanterns,ribbon,blueprint,supper:pixels,beacon:pixels,saturn:stipple,dunes:stipple,luna:typeField,contour:typeField})[scene](()=>hash(++n))
  slow=0;resolution(1)
  paint()
 }
 function resolution(value){
  ratio=value
  view.width=Math.ceil(base.width*ratio);view.height=Math.ceil(base.height*ratio)
  c=view.getContext('2d',{alpha:false})
  c.scale(scale*ratio,scale*ratio)
 }
 function paint(){
  if(!draw)return
  if(['falls','supper','beacon','saturn','dunes','terminal','luna','contour'].includes(scene)){draw();return}
  if(scene==='ribbon')rect(0,0,w+1,h+1,'#090907')
  else if(scene==='fabric')rect(0,0,w+1,h+1,'#242222')
  else if(scene==='prism')rect(0,0,w+1,h+1,'#150d13')
  else c.drawImage(base,0,0,base.width/scale,base.height/scale)
  draw()
 }
 function frame(now){
  if(!last||now-last>=1000/65){
   // Keep native detail unless sustained slow frames call for a smaller moving layer.
   if(last&&now-last>42)slow++
   else slow=max(0,slow-1)
   if(slow>=5&&view.width>1560){
    resolution(max(1440/base.width,ratio*.73));slow=0
   }
   dt=last?min(.05,(now-last)/1000)*speed:0;t+=dt;breeze+=(focus()*2-1-breeze)*(1-exp(-dt*7))
   last=now;paint()
  }
  id=requestAnimationFrame(frame)
 }
 function sync(){
  cancelAnimationFrame(id);last=0
  if(paused&&base&&ratio<1){resolution(1);dt=0;paint()}
  if(visible&&!paused&&!document.hidden)id=requestAnimationFrame(frame)
 }
 function pointer(e){
  clearTimeout(release)
  const r=view.getBoundingClientRect()
  x=(e.clientX-r.left)*w/r.width;y=(e.clientY-r.top)*h/r.height
 }
 function clear(){x=y=-900}
 view.onpointermove=pointer;view.onpointerdown=e=>{pointer(e);tap++}
 view.onpointerleave=e=>{if(e.pointerType!=='touch')clear()};view.onpointercancel=clear
 let release
 view.onpointerup=e=>{
  clearTimeout(release)
  if(e.pointerType==='touch')release=setTimeout(clear,1300)
 }
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 const ro=new ResizeObserver(resize)
 io.observe(host);ro.observe(host);document.addEventListener('visibilitychange',sync)
 function tint(value){view.style.filter=value?'hue-rotate('+Number(value)+'deg)':''}
 tint(hue)
 return {play(on){paused=!on;sync()},get paused(){return paused},tint,
  pace(value){speed=Number(value)},remix(value){seed=Number(value);resize()},
  destroy(){clearTimeout(release);io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',sync);cancelAnimationFrame(id);credit?.remove();view.remove()}
 }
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
