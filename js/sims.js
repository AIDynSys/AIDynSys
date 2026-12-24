/* Live simulations. Each entry in S has: title, cap, control {label,min,max,step,value}, init, step, draw, click.
   They are simplified illustrations of research themes, not the published algorithms. */
(function(){
const S={},R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
const dot=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const line=(c,p,col,w,a=1)=>{if(p.length<2)return;c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.globalAlpha=1};
const label=(c,s,x,y,col,al='left')=>{c.font='500 13px "Schibsted Grotesk",system-ui,sans-serif';c.textAlign=al;c.fillStyle=col;c.fillText(s,x,y)};
const gauss=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(TAU*R());

S.opinion={title:'Misinformation in a network',cap:'Click any person to start a rumor. It spreads unnoticed for three rounds; after that, the planner can protect a limited number of people per round.',
 control:{label:'Protected per round',min:0,max:5,step:1,value:2},
 init(s){const n=70;s.n=[];let g=0;while(s.n.length<n&&g++<6000){const p={x:.04+.92*R(),y:.08+.82*R(),e:[],st:0,a:0};if(s.n.every(q=>Math.hypot((p.x-q.x)*1.6,p.y-q.y)>.105))s.n.push(p)}
  s.n.forEach((p,i)=>s.n.map((q,j)=>[Math.hypot((p.x-q.x)*1.6,p.y-q.y),j]).sort((a,b)=>a[0]-b[0]).slice(1,4).forEach(([,j])=>{if(!p.e.includes(j)){p.e.push(j);s.n[j].e.push(i)}}));s.t=0;s.quiet=0;this.seed(s,Math.floor(R()*s.n.length))},
 seed(s,i){s.n.forEach(p=>{p.st=0;p.a=0});s.n[i].st=1;s.n[i].a=1;s.t=0;s.quiet=0;s.rd=0},
 step(s,dt,v){s.n.forEach(p=>p.a=Math.min(1,p.a+dt*2));s.t+=dt;if(s.t<1)return;s.t=0;
  const front=()=>s.n.map((p,i)=>i).filter(i=>!s.n[i].st&&s.n[i].e.some(j=>s.n[j].st===1));
  front().map(i=>[s.n[i].e.filter(j=>!s.n[j].st).length,i]).sort((a,b)=>b[0]-a[0]).slice(0,s.rd++<3?0:v).forEach(([,i])=>{s.n[i].st=2;s.n[i].a=0});
  const f=front();if(!f.length){if(++s.quiet>4)this.seed(s,Math.floor(R()*s.n.length));return}
  f.forEach(i=>{if(R()<.6){s.n[i].st=1;s.n[i].a=0}})},
 draw(c,s,W,H,C,m){const X=p=>p.x*W,Y=p=>p.y*H;s.n.forEach((p,i)=>p.e.forEach(j=>{if(j>i){const q=s.n[j],b=p.st===1&&q.st===1;line(c,[[X(p),Y(p)],[X(q),Y(q)]],b?C.c2:C.line,b?2:1)}}));
  s.n.forEach(p=>{const r=m?4:7;dot(c,X(p),Y(p),r,C.mute);if(p.st)dot(c,X(p),Y(p),r*1.25*p.a,p.st===1?C.c2:C.c1)});
  if(!m){const k=t=>s.n.filter(p=>p.st===t).length;label(c,k(1)+' misinformed',14,H-12,C.c2);label(c,k(2)+' protected',140,H-12,C.c1);label(c,s.n.length+' people',W-14,H-12,C.mute,'right')}},
 click(s,x,y){let b=0,d=9;s.n.forEach((p,i)=>{const e=Math.hypot(p.x-x,p.y-y);if(e<d){d=e;b=i}});this.seed(s,b)}};

const lor=u=>[10*(u[1]-u[0]),u[0]*(28-u[2])-u[1],u[0]*u[1]-8/3*u[2]];
const rk=(u,h)=>{const a=lor(u),b=lor(u.map((v,i)=>v+h/2*a[i])),d=lor(u.map((v,i)=>v+h/2*b[i])),e=lor(u.map((v,i)=>v+h*d[i]));return u.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*d[i]+e[i]))};
const nrm=u=>[u[0]/8,u[1]/9,(u[2]-23.5)/8.6],H0=.02;
S.chaos={title:'Predicting chaos',cap:'A small reservoir network is trained here in your browser on the Lorenz system, then runs on its own. It follows the true path for a while before chaos pulls them apart. Click to restart the forecast.',
 control:{label:'Reservoir size',min:20,max:220,step:20,value:160},
 init(s,v){this.train(s,v)},
 train(s,N){s.N=N;const A=[];for(let i=0;i<N;i++){const row=[];for(let k=0;k<6;k++)row.push([Math.floor(R()*N),R()*2-1]);A.push(row)}
  let x=Array.from({length:N},()=>R()),l=1;for(let k=0;k<80;k++){x=A.map(r=>r.reduce((a,[j,w])=>a+w*x[j],0));l=Math.hypot(...x)||1;x=x.map(q=>q/l)}
  /* ratio over many steps approximates the spectral radius */let g=0;for(let k=0;k<100;k++){x=A.map(r=>r.reduce((a,[j,w])=>a+w*x[j],0));l=Math.hypot(...x)||1;g+=Math.log(l);x=x.map(q=>q/l)}const sr=.6/Math.exp(g/100);A.forEach(r=>r.forEach(e=>e[1]*=sr));
  s.A=A;s.B=Array.from({length:N},()=>[0,1,2].map(()=>(R()*2-1)*.35));s.b=Array.from({length:N},()=>(R()*2-1)*.5);
  const G=Array.from({length:N+1},()=>new Float64Array(N+4)),T=3500;let u=[1+R(),1,20];for(let k=0;k<800;k++)u=rk(u,H0);let r=new Float64Array(N);
  for(let t=0;t<T;t++){r=this.up(s,r,nrm(u));u=rk(u,H0);if(t<150)continue;const f=this.ft(r),y=nrm(u);for(let i=0;i<=N;i++){const fi=f[i],Gi=G[i];for(let j=i;j<=N;j++)Gi[j]+=fi*f[j];for(let j=0;j<3;j++)Gi[N+1+j]+=fi*y[j]}}
  for(let i=0;i<=N;i++){for(let j=0;j<i;j++)G[i][j]=G[j][i];G[i][i]+=1e-5}
  for(let i=0;i<=N;i++){let p=i;for(let k=i+1;k<=N;k++)if(Math.abs(G[k][i])>Math.abs(G[p][i]))p=k;[G[i],G[p]]=[G[p],G[i]];for(let k=i+1;k<=N;k++){const q=G[k][i]/G[i][i];if(q)for(let j=i;j<N+4;j++)G[k][j]-=q*G[i][j]}}
  s.W=[0,1,2].map(d=>{const w=new Float64Array(N+1);for(let i=N;i>=0;i--){let a=G[i][N+1+d];for(let j=i+1;j<=N;j++)a-=G[i][j]*w[j];w[i]=a/G[i][i]}return w});
  s.u=u;s.r=r;this.sync(s)},
 up(s,r,x){const o=new Float64Array(s.N);for(let i=0;i<s.N;i++){let a=s.b[i]+s.B[i][0]*x[0]+s.B[i][1]*x[1]+s.B[i][2]*x[2];for(const [j,w] of s.A[i])a+=w*r[j];o[i]=Math.tanh(a)}return o},
 ft(r){const f=new Float64Array(r.length+1);for(let i=0;i<r.length;i++)f[i]=i%2?r[i]*r[i]:r[i];f[r.length]=1;return f},
 sync(s){for(let k=0;k<250;k++){s.r=this.up(s,s.r,nrm(s.u));s.u=rk(s.u,H0)}s.p=nrm(s.u);s.a=[];s.q=[];s.t=0;s.lost=0;s.hold=0},
 step(s,dt,v){if(v!==s.N)this.train(s,v);for(let k=0;k<2;k++){const y=nrm(s.u);s.a.push(y);s.q.push(s.p);if(s.a.length>420){s.a.shift();s.q.shift()}
   if(!s.lost&&Math.hypot(y[0]-s.p[0],y[1]-s.p[1],y[2]-s.p[2])>.8)s.lost=s.t;s.t+=H0;if(s.lost&&(s.hold+=H0)>9){this.sync(s);return}
   s.r=this.up(s,s.r,s.p);const f=this.ft(s.r);s.p=s.W.map(w=>{let a=0;for(let i=0;i<w.length;i++)a+=w[i]*f[i];return cl(a,-4,4)});s.u=rk(s.u,H0)}},
 draw(c,s,W,H,C,m){const k=Math.min(W/6,H/5.4),P=p=>[W/2+k*(p[0]*.8+p[1]*.3),H*.52-k*p[2]];line(c,s.a.map(P),C.mute,m?1.5:2,.75);line(c,s.q.map(P),C.acc,m?1.5:2);
  if(s.a.length){dot(c,...P(s.a[s.a.length-1]),5,C.mute);dot(c,...P(s.q[s.q.length-1]),5,C.acc)}
  if(!m){label(c,'True system',14,24,C.mute);label(c,'Network forecast',14,44,C.acc);label(c,s.lost?'Tracked for '+(s.lost*.906).toFixed(1)+' Lyapunov times':'Tracking: '+(s.t*.906).toFixed(1)+' Lyapunov times',W-14,24,C.ink,'right')}},
 click(s){this.sync(s)}};

S.robots={title:'Robots sharing a floor',cap:'Each robot plans alone and only exchanges a message when a collision is predicted. Click a cell to send the nearest robot there.',
 control:{label:'Robots',min:4,max:16,step:1,value:9},
 init(s,v){s.w=18;s.h=10;s.o=new Set();for(let x=2;x<16;x+=3)for(const y of [1,2,3,6,7,8]){s.o.add(y*18+x);if(y!==1&&y!==8)s.o.add(y*18+x+1)}s.g=[];s.msg=0;s.full=0;s.t=0;s.fl=[];while(s.g.length<v)this.add(s)},
 free(s){let c;do c=Math.floor(R()*s.w*s.h);while(s.o.has(c)||s.g.some(a=>a.c===c||a.goal===c));return c},
 add(s){const c=this.free(s),a={c,p:c,path:[],stuck:0};s.g.push(a);a.goal=this.free(s);a.path=this.plan(s,a,[])},
 nb(s,c){const x=c%s.w,r=[];if(x>0)r.push(c-1);if(x<s.w-1)r.push(c+1);if(c>=s.w)r.push(c-s.w);if(c<s.w*(s.h-1))r.push(c+s.w);return r.filter(k=>!s.o.has(k))},
 plan(s,a,av){/* BFS over (cell, time); avoids the given robots' next 6 steps */const at=(b,t)=>t===0?b.c:b.path.length?b.path[Math.min(t,b.path.length)-1]:b.c,K=7,seen=new Set([a.c+',0']);let q=[{c:a.c,t:0,f:null}];
  for(let i=0;i<q.length&&i<5000;i++){const n=q[i];if(n.c===a.goal){const o=[];for(let k=n;k.f;k=k.f)o.unshift(k.c);return o}
   for(const d of [...this.nb(s,n.c),n.c]){const t=n.t+1,key=d+','+Math.min(t,K);if(seen.has(key))continue;if(t<K&&av.some(b=>at(b,t)===d||(at(b,t-1)===d&&at(b,t)===n.c)))continue;seen.add(key);q.push({c:d,t,f:n})}}return []},
 step(s,dt,v){while(s.g.length<v)this.add(s);s.g.length=v;s.t+=dt*2.6;s.fl.forEach(f=>f.a-=dt);s.fl=s.fl.filter(f=>f.a>0);if(s.t<1)return;s.t=0;s.full+=v*(v-1);
  s.g.forEach(a=>{a.p=a.c;if(a.c===a.goal){a.goal=this.free(s);a.path=this.plan(s,a,[])}});
  const at=(b,t)=>t===0?b.c:b.path.length?b.path[Math.min(t,b.path.length)-1]:b.c;
  for(let i=1;i<v;i++){const a=s.g[i],hit=s.g.slice(0,i).filter(b=>[1,2,3].some(t=>at(a,t)===at(b,t)||(at(a,t)===at(b,t-1)&&at(a,t-1)===at(b,t))));if(hit.length){s.msg+=hit.length*2;hit.forEach(b=>s.fl.push({a:.6,i,b:s.g.indexOf(b)}));a.path=this.plan(s,a,s.g.slice(0,i))}}
  const occ=new Set(s.g.map(a=>a.c));s.g.forEach(a=>{const n=a.path[0];if(n===undefined){a.path=this.plan(s,a,[]);a.stuck++}else if(n===a.c){a.path.shift()}else if(!occ.has(n)){occ.delete(a.c);occ.add(n);a.c=n;a.path.shift();a.stuck=0}else a.stuck++;
   if(a.stuck>3){a.stuck=0;const f=this.nb(s,a.c).filter(k=>!occ.has(k));if(f.length){const k=f[Math.floor(R()*f.length)];occ.delete(a.c);occ.add(k);a.c=k}a.path=this.plan(s,a,[])}})},
 geo(s,W,H){const k=Math.min(W/(s.w+.6),(H-28)/(s.h+.4));return[k,(W-k*s.w)/2,(H-24-k*s.h)/2]},
 draw(c,s,W,H,C,m){const[k,ox,oy]=m?[Math.min(W/18.4,H/10.4),(W-Math.min(W/18.4,H/10.4)*18)/2,(H-Math.min(W/18.4,H/10.4)*10)/2]:this.geo(s,W,H),P=q=>[ox+(q%s.w+.5)*k,oy+(Math.floor(q/s.w)+.5)*k];
  c.fillStyle=C.line;s.o.forEach(q=>{const p=P(q);c.fillRect(p[0]-k/2+1,p[1]-k/2+1,k-2,k-2)});const e=cl(s.t,0,1),pos=a=>{const p=P(a.p),q=P(a.c);return[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e]};
  s.g.forEach(a=>{line(c,[pos(a),...a.path.map(P)],C.c1,1.5,.35);const g=P(a.goal);c.strokeStyle=C.c1;c.lineWidth=1.5;c.strokeRect(g[0]-k*.2,g[1]-k*.2,k*.4,k*.4)});
  s.fl.forEach(f=>{const a=s.g[f.i],b=s.g[f.b];if(a&&b)line(c,[pos(a),pos(b)],C.c2,3,cl(f.a*2,0,1))});s.g.forEach((a,i)=>dot(c,...pos(a),k*.32,s.fl.some(f=>f.i===i||f.b===i)?C.c2:C.c1));
  if(!m){label(c,s.msg.toLocaleString()+' messages on conflict',14,H-8,C.c2);label(c,s.full.toLocaleString()+' if everyone broadcast every step',W-14,H-8,C.mute,'right')}},
 click(s,x,y,W,H){const[k,ox,oy]=this.geo(s,W,H),i=Math.floor((x*W-ox)/k),j=Math.floor((y*H-oy)/k),q=j*s.w+i;if(i<0||j<0||i>=s.w||j>=s.h||s.o.has(q))return;const a=s.g.slice().sort((a,b)=>Math.abs(a.c%18-i)+Math.abs((a.c/18|0)-j)-Math.abs(b.c%18-i)-Math.abs((b.c/18|0)-j))[0];a.goal=q;a.path=this.plan(s,a,[])}};

S.event={title:'Control with fewer messages',cap:'An unstable pendulum is balanced over a network. The controller predicts the motion with a model, and the sensor transmits only when that prediction drifts too far. Raise the threshold to save messages, and click to push the pendulum.',
 control:{label:'Trigger threshold',min:.01,max:.16,step:.01,value:.05},
 init(s){s.x=[.25,0];s.h=[.25,0];s.d=[];s.k=2;s.T=0},
 step(s,dt,v){const h=.004;for(let i=0;i<4;i++){s.T+=h;if((s.k-=h)<0){s.x[1]+=(R()<.5?-1:1)*(.5+R()*.7);s.k=2.5+R()*2}const e=Math.hypot(s.x[0]-s.h[0],(s.x[1]-s.h[1])*.3);let f=0;if(e>v){s.h=s.x.slice();f=1}const u=-(24*s.h[0]+8*s.h[1]);s.h=[s.h[0]+h*s.h[1],s.h[1]+h*(9.8*Math.sin(s.h[0])+u)];s.x=[s.x[0]+h*s.x[1],s.x[1]+h*(9.8*Math.sin(s.x[0])+u)+.35*Math.sqrt(h)*gauss()];s.x[0]=cl(s.x[0],-1.2,1.2);if(i===3||f)s.d.push([s.T,s.x[0],s.h[0],f])}while(s.d.length&&s.T-s.d[0][0]>6)s.d.shift()},
 draw(c,s,W,H,C,m){const pw=m?W*.3:W*.32,cx=pw/2,cy=H*.78,L=Math.min(H*.55,pw*.9);c.fillStyle=C.line;c.fillRect(cx-pw*.35,cy+6,pw*.7,3);line(c,[[cx,cy],[cx+Math.sin(s.x[0]*1.6)*L,cy-Math.cos(s.x[0]*1.6)*L]],C.ink,m?4:6);dot(c,cx+Math.sin(s.x[0]*1.6)*L,cy-Math.cos(s.x[0]*1.6)*L,m?7:12,C.acc);dot(c,cx,cy,m?5:8,C.ink);
  const x0=pw+10,w=W-x0-14,X=t=>x0+w*(1-(s.T-t)/6),Y=v=>H*.42-cl(v,-.6,.6)*H*.5;line(c,[[x0,Y(0)],[x0+w,Y(0)]],C.line,1);const st=[];s.d.forEach((q,i)=>{if(i)st.push([X(q[0]),Y(s.d[i-1][2])]);st.push([X(q[0]),Y(q[2])])});line(c,st,C.c2,1.5);line(c,s.d.map(q=>[X(q[0]),Y(q[1])]),C.c1,2.2);
  s.d.forEach(q=>{if(q[3])line(c,[[X(q[0]),H*.8],[X(q[0]),H*.88]],C.c2,1.5)});if(!m){const n=s.d.filter(q=>q[3]).length,full=Math.max(1,Math.min(6,s.T)/.004);label(c,'Angle',x0,24,C.c1);label(c,'Controller’s prediction',x0+50,24,C.c2);label(c,n+' messages in 6 s, '+(100*(1-n/full)).toFixed(0)+'% fewer than sending every sample',x0,H-14,C.ink)}},
 click(s,x){s.x[1]+=x<.16?1.1:-1.1}};

S.poison={title:'Poisoning a learned controller',cap:'Both controllers minimize a cost, but an attacker has distorted the cost one of them learned from, so control effort looks more expensive than it is. With strong distortion it turns sluggish and takes much longer to settle. Click to choose a new starting point.',
 control:{label:'Reward distortion',min:1,max:60,step:1,value:25},
 init(s,v){this.go(s,[-1.5,1.3])},go(s,x){s.a=[x];s.b=[x];s.T=0},K:r=>[Math.sqrt(1/r),Math.sqrt(1/r+2*Math.sqrt(1/r))],
 step(s,dt,v){if(v!==s.v){s.v=v;this.go(s,s.a[0])}const f=(x,k)=>[x[0]+.02*x[1],x[1]-.02*(k[0]*x[0]+k[1]*x[1])];s.T+=.02;if(s.T<14){s.a.push(f(s.a[s.a.length-1],this.K(.2)));s.b.push(f(s.b[s.b.length-1],this.K(.2*v)))}else if(s.T>17){const t=R()*TAU;this.go(s,[1.7*Math.cos(t),1.4*Math.sin(t)])}},
 draw(c,s,W,H,C,m){const k=Math.min(W/9,H/4.4),P=p=>[W/2+p[0]*k,H/2-p[1]*k];line(c,[[0,H/2],[W,H/2]],C.line,1);line(c,[[W/2,0],[W/2,H]],C.line,1);line(c,s.b.map(P),C.c2,2.5);line(c,s.a.map(P),C.c1,2.5);dot(c,...P(s.b[s.b.length-1]),6,C.c2);dot(c,...P(s.a[s.a.length-1]),6,C.c1);dot(c,...P([0,0]),3,C.ink);
  if(!m){const st=q=>{let i=q.length-1;while(i>=0&&Math.hypot(...q[i])<.1)i--;return i>=q.length-1?'still settling':'settled in '+(i*.02).toFixed(1)+' s'};label(c,'True cost: '+st(s.a),14,24,C.c1);label(c,'Poisoned cost: '+st(s.b),14,44,C.c2);label(c,'position error',W-14,H/2-8,C.mute,'right');label(c,'velocity',W/2+8,H-12,C.mute)}},
 click(s,x,y,W,H){const k=Math.min(W/9,H/4.4);this.go(s,[(x*W-W/2)/k,(H/2-y*H)/k])}};

S.formation={title:'Formation with sparse communication',cap:'Two kinds of vehicles hold a formation, and only two of them know the destination. Lines light up when a vehicle broadcasts. Click to move the destination.',
 control:{label:'Broadcast threshold',min:.005,max:.08,step:.005,value:.02},
 init(s){s.n=12;s.g=Array.from({length:12},(_,i)=>{const a=TAU*i/12;return{p:[.2+R()*1.2,.1+R()*.8],o:[.26*Math.cos(a),.26*Math.sin(a)],f:0,h:null}});s.g.forEach(a=>a.h=a.p.slice());s.c=[.8,.5];s.T=0;s.m=[]},
 step(s,dt,v){s.T+=dt;s.auto=(s.auto||0)+dt;if(s.auto>9){s.auto=0;s.c=[.4+R()*.8,.33+R()*.34]}s.g.forEach(a=>{a.f=Math.max(0,a.f-dt*2.5);if(Math.hypot(a.p[0]-a.h[0],a.p[1]-a.h[1])>v){a.h=a.p.slice();a.f=1;s.m.push(s.T)}});while(s.m.length&&s.T-s.m[0]>5)s.m.shift();
  const nx=s.g.map((a,i)=>[0,1].map(d=>{let u=0;for(const j of [1,2,10,11]){const b=s.g[(i+j)%12];u-=(a.p[d]-a.o[d])-(b.h[d]-b.o[d])}if(i%6===0)u-=5*(a.p[d]-a.o[d]-s.c[d]);return cl(u*(i%2?1.6:1),-.5,.5)}));s.g.forEach((a,i)=>{a.p[0]+=nx[i][0]*dt;a.p[1]+=nx[i][1]*dt})},
 draw(c,s,W,H,C,m){const k=Math.min(W/1.6,H),P=p=>[W/2+(p[0]-.8)*k,H/2+(p[1]-.5)*k];s.g.forEach((a,i)=>[1,2].forEach(j=>{const b=s.g[(i+j)%12],f=Math.max(a.f,b.f);line(c,[P(a.p),P(b.p)],C.line,1);if(f>.05)line(c,[P(a.p),P(b.p)],C.c2,2,f*.8)}));const q=P(s.c);line(c,[[q[0]-9,q[1]],[q[0]+9,q[1]]],C.acc,2);line(c,[[q[0],q[1]-9],[q[0],q[1]+9]],C.acc,2);
  s.g.forEach((a,i)=>{const p=P(a.p),r=m?5:8;if(i%2){c.fillStyle=C.c3;c.fillRect(p[0]-r,p[1]-r,2*r,2*r)}else dot(c,p[0],p[1],r,C.c1)});if(!m)label(c,(s.m.length/Math.max(1,Math.min(5,s.T))).toFixed(1)+' broadcasts per second',14,H-14,C.c2)},
 click(s,x,y,W,H){const k=Math.min(W/1.6,H);s.c=[(x*W-W/2)/k+.8,(y*H-H/2)/k+.5];s.auto=0}};

S.guard={title:'Guardrails on an answer',cap:'A question travels through linked concepts toward an answer. With strict guardrails, steps that clinical knowledge marks as unsafe are blocked and rerouted.',
 control:{label:'Guardrail strictness (%)',min:0,max:100,step:10,value:100},
 init(s){s.L=[1,4,5,5,4].map((n,l)=>Array.from({length:n},(_,i)=>({x:.07+l*.215,y:(i+1)/(n+1)+(R()-.5)*.05,bad:l>1&&(i*7+l*3)%5===1})));s.w=[];s.t=0;s.ok=0;s.no=0;s.bl=0},
 step(s,dt,v){s.t-=dt;if(s.t<0){s.t=.7;s.w.push({l:0,a:s.L[0][0],b:null,e:0,tr:[s.L[0][0]]})}s.w.forEach(w=>{if(!w.b){if(w.l===4){w.done=(w.done||0)+dt;if(!w.c){w.c=1;w.tr.some(n=>n.bad)?s.no++:s.ok++}return}const o=s.L[w.l+1];let n=o[Math.floor(R()*o.length)];if(n.bad&&R()*100<v){s.bl++;n.hit=1;n=o.filter(q=>!q.bad)[Math.floor(R()*o.filter(q=>!q.bad).length)]}w.b=n;w.e=0}w.e+=dt*1.3;if(w.e>=1){w.a=w.b;w.b=null;w.l++;w.tr.push(w.a)}});s.w=s.w.filter(w=>!(w.done>1));s.L.flat().forEach(n=>n.hit=Math.max(0,(n.hit||0)-dt*2))},
 draw(c,s,W,H,C,m){const P=n=>[n.x*W,n.y*(H-(m?0:30))];for(let l=0;l<4;l++)s.L[l].forEach(a=>s.L[l+1].forEach(b=>line(c,[P(a),P(b)],C.line,1,.7)));s.w.forEach(w=>{const p=w.tr.map(P),col=w.tr.some(n=>n.bad)?C.c2:C.c3;let h=P(w.a);if(w.b){const q=P(w.b);h=[h[0]+(q[0]-h[0])*w.e,h[1]+(q[1]-h[1])*w.e]}line(c,[...p,h],col,2.5,w.done?1-w.done:.8);dot(c,...h,m?4:6,col)});
  s.L.flat().forEach(n=>{const p=P(n),r=m?5:9;dot(c,...p,r+(n.hit||0)*7,n.bad?C.c2:C.c1);if(n.bad){c.strokeStyle=C.stage;c.lineWidth=2;const q=r*.45;line(c,[[p[0]-q,p[1]-q],[p[0]+q,p[1]+q]],C.stage,2);line(c,[[p[0]+q,p[1]-q],[p[0]-q,p[1]+q]],C.stage,2)}});if(!m){label(c,s.ok+' safe answers',14,H-10,C.c3);label(c,s.no+' unsafe',130,H-10,C.c2);label(c,s.bl+' steps blocked',W-14,H-10,C.mute,'right')}}};

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function run(cv,id,mini){const D=S[id],c=cv.getContext('2d'),s={};let v=D.control.value,on=!still,vis=false,raf=0,last=0,W=0,H=0,C;
 const col=()=>{const g=getComputedStyle(document.documentElement);C={};['ink','mute','line','acc','c1','c2','c3','stage'].forEach(k=>C[k]=g.getPropertyValue('--'+k).trim())};
 const paint=()=>{if(!W)return;c.clearRect(0,0,W,H);D.draw(c,s,W,H,C,mini)};
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);paint()};
 const adv=()=>D.step(s,1/60,v);const loop=t=>{raf=0;if(!on||!vis)return;if(t-last>14){last=t;adv();paint()}raf=requestAnimationFrame(loop)},kick=()=>{if(!raf&&on&&vis)raf=requestAnimationFrame(loop)};
 col();D.init(s,v);for(let i=0;i<(still||mini?240:60);i++)adv();const ro=new ResizeObserver(size);ro.observe(cv);const io=new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;kick()});io.observe(cv);const th=()=>{col();paint()};addEventListener('themechange',th);
 const ck=e=>{const r=cv.getBoundingClientRect();if(D.click){D.click(s,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,W,H);paint()}};if(!mini)cv.addEventListener('click',ck);
 return{set(x){v=x;if(!on){for(let i=0;i<120;i++)adv();paint()}},toggle(){on=!on;kick();return on},on:()=>on,stop(){on=false;ro.disconnect();io.disconnect();removeEventListener('themechange',th);cv.removeEventListener('click',ck)}}}
function mount(el,id){if(el._s)el._s.stop();const D=S[id],k=D.control;el.innerHTML=`<canvas role="img" aria-label="Simulation: ${D.title}"></canvas><div class="ctl"><label><span>${k.label}</span><input type="range" min="${k.min}" max="${k.max}" step="${k.step}" value="${k.value}"><output>${k.value}</output></label><button class="chip"></button></div><p class="cap">${D.cap}</p>`;
 const r=run(el.querySelector('canvas'),id),b=el.querySelector('button'),i=el.querySelector('input'),l=()=>b.textContent=r.on()?'Pause':'Play';l();b.onclick=()=>{r.toggle();l()};i.oninput=()=>{el.querySelector('output').textContent=i.value;r.set(+i.value)};el._s=r}
window.SIMS={S,run,mount};
})();
