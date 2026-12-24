(function(){
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=PUBS.map((p,i)=>({...p,i})).sort((a,b)=>(b.y||0)-(a.y||0)||a.i-b.i);
const item=p=>`<li><span class="pt">${E(p.t)}</span><small>${E(p.a)}</small><small>${E(p.v||'Preprint')}</small>${p.w?`<span class="aw">${E(p.w)} </span>`:''}${p.l.map(l=>`<a class="lk" href="${E(l[1])}">${E(l[0])}</a>`).join('')}<button class="lk" data-c="${p.i}">Copy citation</button></li>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const p=PUBS[b.dataset.c];const done=t=>{b.textContent=t;setTimeout(()=>b.textContent='Copy citation',1500)};navigator.clipboard?navigator.clipboard.writeText(`${p.a}, "${p.t}," ${p.v}.`).then(()=>done('Copied'),()=>done('Copy failed')):done('Copy failed')});
const press=(box,b)=>box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
/* project detail page */
if($('project')){const p=PROJECTS.find(x=>x.id===new URLSearchParams(location.search).get('id'))||PROJECTS[0];document.title=p.title+' | Dynamical Systems and AI Research Group';
 const rel=p.pubs.map(k=>P.find(q=>q.t.startsWith(k))).filter(Boolean);
 $('project').innerHTML=`<p><a href="index.html#projects">All projects</a></p><h1 style="font-size:clamp(1.8rem,3.4vw,2.7rem)">${E(p.title)}</h1><p class="sub">Sponsor: ${E(p.sponsor)}</p><div class="sim" id="sim"></div><div class="two" style="margin-top:48px"><div><h2>Team</h2><ul>${p.team.map(t=>`<li>${E(t)}</li>`).join('')}</ul>${p.links.map(l=>`<p><a href="${E(l[1])}">${E(l[0])}</a></p>`).join('')}<div class="logos">${p.logos.map(l=>`<img src="img/logos/${l}.webp" alt="${l} logo">`).join('')}</div></div><div><h2>Overview</h2>${p.text.map(t=>`<p>${E(t)}</p>`).join('')}${p.points?`<ul>${p.points.map(t=>`<li>${E(t)}</li>`).join('')}</ul>`:''}<h2 style="margin-top:40px">Selected publications</h2><ul class="list">${rel.map(item).join('')}${(p.more||[]).map(t=>`<li>${E(t)}</li>`).join('')}</ul></div></div>`;
 SIMS.mount($('sim'),p.sim);return}
/* hero */
const ht=['chaos','robots','opinion','event'];$('sim-tabs').innerHTML=ht.map(k=>`<button class="chip" data-k="${k}">${{chaos:'Chaos',robots:'Robots',opinion:'Opinions',event:'Control'}[k]}</button>`).join('');
const pick=k=>{press($('sim-tabs'),$('sim-tabs').querySelector(`[data-k=${k}]`));SIMS.mount($('sim'),k)};$('sim-tabs').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.k)};pick('chaos');
$('stats').innerHTML=[[P.filter(p=>p.k==='Journal').length,'journal articles'],[P.filter(p=>p.k==='Conference').length,'conference papers'],[PROJECTS.length,'funded projects'],[PEOPLE.length,'current students']].map(x=>`<div><dt>${x[1]}</dt><dd>${x[0]}</dd></div>`).join('');
/* research */
const area=i=>{const a=AREAS[i],m=P.filter(p=>p.r.includes(a[0]));press($('areas'),$('areas').children[i]);$('area').innerHTML=`<p style="font-size:1.15rem;margin-top:0">${E(a[1])}</p><ul class="list">${m.slice(0,4).map(item).join('')}</ul><button class="btn more" id="seeall">See all ${m.length} in this area</button>`;$('seeall').onclick=()=>{F={q:'',k:'',r:a[0],y:0};sync();$('publications').scrollIntoView()}};
$('areas').innerHTML=AREAS.map(a=>`<button>${E(a[0])}<span>${P.filter(p=>p.r.includes(a[0])).length}</span></button>`).join('');[...$('areas').children].forEach((b,i)=>b.onclick=()=>area(i));
/* projects */
$('proj').innerHTML=PROJECTS.map(p=>`<a href="project.html?id=${p.id}"><canvas aria-hidden="true"></canvas><div><h3>${E(p.title)}</h3><span class="meta">${E(p.sponsor)}</span><p>${E(p.short)}</p></div></a>`).join('');[...$('proj').children].forEach((a,i)=>SIMS.run(a.querySelector('canvas'),PROJECTS[i].sim,true));
/* publications */
let F={q:'',k:'',r:'',y:0},all=false;const kinds=[...new Set(P.map(p=>p.k))],ys=P.map(p=>p.y).filter(Boolean),y0=Math.min(...ys),y1=Math.max(...ys);
$('kind').innerHTML='<option value="">All types</option>'+kinds.map(k=>`<option>${k}</option>`).join('');$('parea').innerHTML='<option value="">All areas</option>'+AREAS.map(a=>`<option>${E(a[0])}</option>`).join('');
const hit=(p,ny)=>(!F.k||p.k===F.k)&&(!F.r||p.r.includes(F.r))&&(ny||!F.y||p.y===F.y)&&F.q.toLowerCase().split(/\s+/).every(w=>(p.t+' '+p.a+' '+p.v).toLowerCase().includes(w));
function pubs(){const m=P.filter(p=>hit(p)),b=P.filter(p=>hit(p,1)),yr=[];for(let y=y0;y<=y1;y++)yr.push([y,b.filter(p=>p.y===y).length]);const mx=Math.max(1,...yr.map(y=>y[1]));
 $('years').innerHTML=yr.map(([y,n])=>`<button data-y="${y}" aria-pressed="${F.y===y}" aria-label="${y}: ${n} publications">${n||''}<i style="height:${n/mx*100}px"></i>${"’"+String(y).slice(2)}</button>`).join('');
 $('count').textContent=`${m.length} of ${P.length} publications${F.y?' in '+F.y:''}`;$('pubs').innerHTML=m.slice(0,all?999:10).map(item).join('')||'<li>No publications match. Try clearing a filter.</li>';$('pmore').hidden=all||m.length<=10;$('pmore').textContent=`Show all ${m.length}`;$('clear').hidden=!(F.q||F.k||F.r||F.y)}
function sync(){all=false;$('q').value=F.q;$('kind').value=F.k;$('parea').value=F.r;pubs()}
$('q').oninput=e=>{F.q=e.target.value.trim();all=false;pubs()};$('kind').onchange=e=>{F.k=e.target.value;all=false;pubs()};$('parea').onchange=e=>{F.r=e.target.value;all=false;pubs()};$('pmore').onclick=()=>{all=true;pubs()};$('clear').onclick=()=>{F={q:'',k:'',r:'',y:0};sync()};
$('years').onclick=e=>{const b=e.target.closest('button');if(!b)return;const y=+b.dataset.y;F.y=F.y===y?0:y;all=false;pubs();$('years').querySelector(`[data-y="${y}"]`).focus()};
area(0);pubs();
/* people */
const team=g=>{press($('ptabs'),$('ptabs').children[g]);$('team').hidden=!!g;$('past').hidden=!g};[...$('ptabs').children].forEach((b,i)=>b.onclick=()=>team(i));team(0);
$('team').innerHTML=PEOPLE.map(p=>`<div><img src="img/team/${p[1]}.webp" alt="" loading="lazy" width="360" height="360"><strong>${p[4]?`<a href="${p[4]}">${E(p[0])}</a>`:E(p[0])}</strong><small class="meta">${E(p[2])}</small><small class="meta">${E(p[3])}</small></div>`).join('');
$('past').innerHTML=PAST.map(p=>`<li><strong>${E(p[0])}</strong>, ${E(p[1])}<small>${E(p[2])}</small><small>${E(p[3])}</small></li>`).join('');
/* news */
let nk='',nn=8;const nks=['','Paper','Award','Funding','People','Event'],nl=['All','Papers','Awards','Funding','People','Events'];$('ntabs').innerHTML=nks.map((k,i)=>`<button class="chip" data-k="${k}">${nl[i]}</button>`).join('');
const news=()=>{const m=NEWS.filter(n=>!nk||n.k===nk);press($('ntabs'),$('ntabs').querySelector(`[data-k="${nk}"]`));$('nlist').innerHTML=m.slice(0,nn).map(n=>`<li><time class="meta" datetime="${n.d}">${new Date(n.d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</time><span>${n.h}</span></li>`).join('');$('nmore').hidden=m.length<=nn};
$('ntabs').onclick=e=>{const b=e.target.closest('button');if(b){nk=b.dataset.k;nn=8;news()}};$('nmore').onclick=()=>{nn=999;news()};news();
const jump=()=>{const t=location.hash&&$(location.hash.slice(1));if(t)t.scrollIntoView({behavior:'instant'})};jump();addEventListener('load',jump);
})();
