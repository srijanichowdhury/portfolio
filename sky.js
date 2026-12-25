const c=document.querySelector('canvas'),g=c.getContext('2d')
let w,h,mx,my,stars=[],ripples=[],base
function draw(){
 let seed=12,r=()=> (seed=seed*16807%2147483647)/2147483647
 w=c.width=Math.round(c.clientWidth/2.4);h=c.height=Math.round(c.clientHeight/2.4)
 let box=(x,y,a,b,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),Math.ceil(a),Math.ceil(b))}
 let horizon=Math.round(h*.86)
 let grad=g.createLinearGradient(0,0,0,horizon)
 ;['#0c0d26','#1d1944','#392765','#905395','#ffaca0'].forEach((v,i)=>grad.addColorStop([0,.38,.66,.86,1][i],v))
 box(0,0,w,h,grad)
 stars=[];ripples=[]
 for(let i=0;i<w*h/340;i++){
 let x=r()*w,y=r()*h*.74
 if(y<h*.095||x>w*.14&&x<w*.86&&y>h*.2&&y<h*.66)continue
 box(x,y,1,1,'rgba(253,225,255,'+r()*.75+')')
 if(r()<.08)stars.push([x,y,r()*7])
 }
 mx=w*.84;my=h*(w<h?.175:.256)
 let radius=Math.min(w*.047,h*.056)
 let glow=g.createRadialGradient(mx,my,1,mx,my,radius*3)
 glow.addColorStop(0,'#ffbdab55');glow.addColorStop(1,'#ffbdaa00');box(0,0,w,h,glow)
 for(let x=-radius;x<=radius;x++)for(let y=-radius;y<=radius;y++)
 if(x*x+y*y<radius**2&&(x-radius*.43)**2+(y+radius*.32)**2>radius**2*.86)box(mx+x,my+y,1,1,'#ffe7b9')
 for(let i=0;i<34;i++){
 let a=r()*w,b=(.44+.38*r())*h
 if(a>w*.18&&a<w*.82&&b<h*.72)continue
 let size=r()*w*.08
 for(let j=0;j<19;j++){
 let t=r()*2-1
 box(a+t*size,b-r()*size*.17*(1-t*t),r()*size+2,1+r()*2,'#ff9cb423')
 }}
 function pine(x,y,s,color){
 box(x,y-s,1,s,color)
 for(let i=1;i<s*.92;i++){
 let span=i*(.08+.11*r())*(1+.23*Math.sin(i*.65))
 box(x-span,y-s+i,span*2,1,color)
 if(r()<.6)box(x-span,y-s+i,1,2,color)
 }}
 for(let layer=0;layer<4;layer++){
 let color=['#a75a91','#79468a','#492f70','#291e50'][layer],noise=0
 for(let x=0;x<w;x++){
 let t=x/w,edge=Math.abs(t-.55)*2
 noise=noise*.94+r()*1.6-.8
 let y=h*(.81+layer*.019-edge*(.22-layer*.029)+.028*Math.sin(t*17+layer*4)+.016*Math.cos(t*39+layer)+.009*Math.sin(t*86))+noise
 box(x,y,1,horizon-y,color)
 if(layer>1&&r()<.45)pine(x,y+2,r()*h*.034*edge+3,color)
 }}
 for(let i=0;i<h-horizon;i++){
 g.drawImage(c,0,horizon-1-i,w,1,0,horizon+i,w,1)
 box(0,horizon+i,w,1,'#47246866')
 for(let j=0;j<10;j++)box(r()*w,horizon+i,r()*w*.06,1,'#ffb1c333')
 ripples.push([w*(.52+r()*.13),horizon+i,r()*w*.05])
 }
 for(let side=0;side<2;side++)for(let x=0;x<w*.46;x++){
 let t=x/(w*.46),y=h*(.838+.165*t+.012*Math.sin(t*13+side))
 let X=side?w-x-1:x
 box(X,y,1,h,'#0d0c24')
 if(r()<.29)pine(X,y+2,(1-t)**2*h*(.15+.34*r())+3,'#0d0c24')
 }
 base=g.getImageData(0,0,w,h);paint(0)
}
function paint(t){
 g.putImageData(base,0,0)
 stars.forEach(([x,y,p])=>{
 g.fillStyle='rgba(255,235,210,'+(.62+.37*Math.sin(t/750+p))+')'
 g.fillRect(Math.round(x)-1,Math.round(y),3,1);g.fillRect(Math.round(x),Math.round(y)-2,1,5)})
 g.fillStyle='#ffd0bd77'
 ripples.forEach(([x,y,l])=>g.fillRect(Math.round(x+4*Math.sin(y+t/870)),y,l,1))
 let f=(t%9000)/1400
 if(f<1)for(let i=0;i<28;i++){g.fillStyle='rgba(255,229,215,'+(1-i/28)*Math.sin(f*Math.PI)+')';g.fillRect(Math.round(w*(.32-.19*f))+i,Math.round(h*.14+f*w*.08-i*.42),1,1)}
}
draw();addEventListener('resize',draw)
setInterval(()=>{if(!document.hidden&&scrollY<c.clientHeight&&!matchMedia('(prefers-reduced-motion: reduce)').matches)paint(performance.now())},60)
