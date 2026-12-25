/* Flow-field background from the original group page, without the p5 library. Click an empty area to change its colors. */
(function(){const rand=(a,b)=>Math.floor(a+Math.random()*(b-a)),cv=document.createElement('canvas'),c=cv.getContext('2d');cv.id='flow';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
let W,H,P=[],o,t=0,on=!matchMedia('(prefers-reduced-motion: reduce)').matches,ang=-Math.PI/2;
const G=new Float32Array(4096).map(()=>Math.random()),g=(x,y,z)=>G[(x+y*16+z*256)&4095],s=v=>v*v*(3-2*v),mix=(a,b,k)=>a+(b-a)*k;
const n1=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=s(x-X),v=s(y-Y),w=s(z-Z),f=k=>mix(mix(g(X,Y,k),g(X+1,Y,k),u),mix(g(X,Y+1,k),g(X+1,Y+1,k),u),v);return mix(f(Z),f(Z+1),w)};
const noise=(x,y,z)=>.5*n1(x,y,z)+.25*n1(2*x,2*y,2*z)+.125*n1(4*x,4*y,4*z)+.0625*n1(8*x,8*y,8*z);
const colors=()=>{o=[0,1].map(()=>`hsla(${rand(20,380)},${rand(20,90)}%,${rand(40,80)}%,.5)`)};
const size=()=>{W=innerWidth;H=innerHeight;cv.width=W;cv.height=H;c.fillStyle='#000';c.fillRect(0,0,W,H);const n=Math.min(1000,Math.round(W*H/1300));while(P.length<n)P.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,k:Math.random()>.5?1:0});P.length=n};
const step=()=>{t++;c.fillStyle='rgba(0,0,0,.071)';c.fillRect(0,0,W,H);c.lineWidth=1.2;[0,1].forEach(k=>{c.strokeStyle=o[k];c.beginPath();for(const p of P){if(p.k!==k)continue;const a=noise(p.x*.009,p.y*.009,t*.009)*Math.PI/2+ang;p.vx+=Math.cos(a);p.vy+=Math.sin(a);const v=Math.hypot(p.vx,p.vy)||1,m=Math.min(k?3:2,v)/v;p.vx*=m;p.vy*=m;const x=p.x+p.vx,y=p.y+p.vy;c.moveTo(p.x,p.y);c.lineTo(x,y);p.x=x<0?W:x>W?0:x;p.y=y<0?H:y>H?0:y}c.stroke()})};
let last=0;const loop=q=>{if(!on)return;if(q-last>14){last=q;step()}requestAnimationFrame(loop)};
colors();size();for(let i=0;i<60;i++)step();requestAnimationFrame(loop);addEventListener('resize',()=>{if(innerWidth!==W||innerHeight>H){size();if(!on)for(let i=0;i<60;i++)step()}});
document.body.addEventListener('click',e=>{if(e.target.closest('a,button,dialog,input,select,label,canvas:not(#flow),video,img,.sim'))return;colors();ang+=Math.PI/3*(Math.random()>.5?1:-1);P.forEach(p=>p.k=Math.random()>.5?1:0)});
const f=document.querySelector('.foot .wrap');if(f){const b=document.createElement('button'),l=()=>b.textContent=on?'Pause background':'Play background';b.className='ic';l();b.onclick=()=>{on=!on;l();if(on)requestAnimationFrame(loop)};f.append(b)}})();
