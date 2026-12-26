(function(){
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=PUBS.map((p,i)=>({...p,i})).sort((a,b)=>(b.y||0)-(a.y||0)||a.i-b.i);
const item=p=>`<li><span class="pt">${E(p.t)}</span><small>${E(p.a)}</small><small>${E(p.v||'Preprint')}</small>${p.w?`<span class="aw">${E(p.w)} </span>`:''}${p.l.map(l=>`<a class="lk" href="${E(l[1])}">${E(l[0])}</a>`).join('')}<button class="lk" data-c="${p.i}">Cite</button></li>`;
const press=(box,b)=>box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
/* project detail page */
if($('project')){const p=PROJECTS.find(x=>x.id===new URLSearchParams(location.search).get('id'))||PROJECTS[0];document.title=p.title+' | AIDynSys';
 const rel=p.pubs.map(k=>{const m=P.filter(q=>q.t.startsWith(k));return m.find(q=>q.k!=='Preprint')||m[0]}).filter(Boolean);
 $('project').innerHTML=`<p><a href="research.html">All projects</a></p><h1 style="font-size:clamp(1.8rem,3.4vw,2.7rem)">${E(p.title)}</h1><p class="sub">Sponsor: ${E(p.sponsor)}</p><div class="figbox">${FIGS(p.id)}</div><div class="two" style="margin-top:48px"><div><h2>Team</h2><ul>${p.team.map(t=>`<li>${E(t)}</li>`).join('')}</ul>${p.links.map(l=>`<p><a href="${E(l[1])}">${E(l[0])}</a></p>`).join('')}<div class="logos">${p.logos.map(l=>`<img src="img/logos/${l}.webp" alt="${l} logo">`).join('')}</div></div><div><h2>Overview</h2>${p.text.map(t=>`<p>${E(t)}</p>`).join('')}${p.points?`<ul>${p.points.map(t=>`<li>${E(t)}</li>`).join('')}</ul>`:''}<h2 style="margin-top:40px">Selected publications</h2><ul class="list">${rel.map(item).join('')}${(p.more||[]).map(t=>`<li>${E(t)}</li>`).join('')}</ul></div></div>`;
 return}
const day=n=>`<li><time class="meta" datetime="${n.d}">${new Date(n.d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</time><span>${n.h}</span></li>`;
/* home page: change the ids to feature other projects */
const split=f=>[['Ongoing',PROJECTS.filter(p=>!p.done)],['Completed',PROJECTS.filter(p=>p.done)]].filter(g=>g[1].length).map(f).join('');
if($('funded'))$('funded').innerHTML=split(([n,l])=>`<h3 class="st">${n}</h3><ul class="list fund">${l.map(p=>`<li><a href="project.html?id=${p.id}">${E(p.title)}</a><span class="meta">${E(p.sponsor)}</span></li>`).join('')}</ul>`);
if($('latest'))$('latest').innerHTML=NEWS.slice(0,4).map(day).join('');
/* research */
if($('areas'))$('areas').innerHTML=AREAS.map(a=>`<div><h3>${E(a[0])}</h3><p>${E(a[1])}</p><a href="publications.html?area=${encodeURIComponent(a[0])}">${P.filter(p=>p.r.includes(a[0])).length} publications</a></div>`).join('');
/* projects */
if($('proj')){$('proj').innerHTML=split(([n,l])=>`<h3 class="st">${n}</h3><div class="proj${l.length%2?' odd':''}">${l.map(p=>`<a href="project.html?id=${p.id}">${FIGS(p.id)}<div><h3>${E(p.title)}</h3><span class="meta">${E(p.sponsor)}</span><p>${E(p.short)}</p></div></a>`).join('')}</div>`)}
/* publications */
if($('pubs')){const ask=new URLSearchParams(location.search),want=ask.get('area');let F={q:ask.get('q')||'',k:'',r:AREAS.some(a=>a[0]===want)?want:'',y:0};/* list headings, in order; within a type the oldest paper is number 1, so a new paper gets the next number and the rest keep theirs */const TY=[['Journal','Journal articles'],['Conference','Conference papers'],['Workshop','Workshop papers and presentations'],['Book','Books'],['Chapter','Book chapters'],['Magazine','Magazine articles'],['Preprint','Preprints']],kinds=TY.map(t=>t[0]),no={},ys=P.map(p=>p.y).filter(Boolean),y0=Math.min(...ys),y1=Math.max(...ys);
$('kind').innerHTML='<option value="">All types</option>'+kinds.map(k=>`<option>${k}</option>`).join('');$('parea').innerHTML='<option value="">All areas</option>'+AREAS.map(a=>`<option>${E(a[0])}</option>`).join('');
kinds.forEach(k=>P.filter(p=>p.k===k).forEach((p,i,l)=>no[p.i]=l.length-i));
const hit=(p,ny)=>(!F.k||p.k===F.k)&&(!F.r||p.r.includes(F.r))&&(ny||!F.y||p.y===F.y)&&F.q.toLowerCase().split(/\s+/).every(w=>(p.t+' '+p.a+' '+p.v).toLowerCase().includes(w));
function pubs(){const m=P.filter(p=>hit(p)),b=P.filter(p=>hit(p,1)),yr=[];for(let y=y0;y<=y1;y++)yr.push([y,b.filter(p=>p.y===y).length]);const mx=Math.max(1,...yr.map(y=>y[1]));
 $('years').innerHTML=yr.map(([y,n])=>`<button data-y="${y}" aria-pressed="${F.y===y}" aria-label="${y}: ${n} publications">${n||''}<i style="height:${n/mx*100}px"></i>${"’"+String(y).slice(2)}</button>`).join('');
 $('count').textContent=`${m.length} of ${P.length} publications${F.y?' in '+F.y:''}`;$('pubs').innerHTML=TY.map(([k,n])=>[n,m.filter(p=>p.k===k)]).filter(g=>g[1].length).map(([n,l])=>`<h2 class="pt">${n} <span>(${l.length})</span></h2><ol class="list num" reversed>${l.map(p=>item(p).replace('<li>',`<li value="${no[p.i]}">`)).join('')}</ol>`).join('')||'<p>No publications match. Try clearing a filter.</p>';$('clear').hidden=!(F.q||F.k||F.r||F.y)}
function sync(){$('q').value=F.q;$('kind').value=F.k;$('parea').value=F.r;pubs()}
$('q').oninput=e=>{F.q=e.target.value.trim();pubs()};$('kind').onchange=e=>{F.k=e.target.value;pubs()};$('parea').onchange=e=>{F.r=e.target.value;pubs()};$('clear').onclick=()=>{F={q:'',k:'',r:'',y:0};sync()};
$('years').onclick=e=>{const b=e.target.closest('button');if(!b)return;const y=+b.dataset.y;F.y=F.y===y?0:y;pubs();$('years').querySelector(`[data-y="${y}"]`).focus()};
sync()}
/* people */
if($('team')){/* group by highest degree; current students Ph.D. first, past collaborators B.S. first */const deg=(L,i,f,down)=>{const G=['B.S.','M.S.','Ph.D.'].map((d,k,D)=>[d,L.filter(p=>D.filter(x=>p[i].includes(x)).pop()===d)]).filter(g=>g[1].length);return(down?G.reverse():G).map(g=>`<h3 class="st">${g[0]}</h3>`+f(g[1])).join('')};
const team=g=>{press($('ptabs'),$('ptabs').children[g]);$('team').hidden=!!g;$('past').hidden=!g};[...$('ptabs').children].forEach((b,i)=>b.onclick=()=>team(i));team(0);
$('team').innerHTML=deg(PEOPLE,2,L=>'<div class="team">'+L.map(p=>`<div>${p[1]?`<img src="img/team/${p[1]}.webp" alt="" loading="lazy" width="360" height="360">`:`<div class="noimg" aria-hidden="true">${p[0].split(' ').map(w=>w[0]).join('')}</div>`}<strong>${p[4]?`<a href="${p[4]}">${E(p[0])}</a>`:E(p[0])}</strong><small class="meta">${E(p[2])}</small><small class="meta">${E(p[3])}</small></div>`).join('')+'</div>',1);
$('past').innerHTML=deg(PAST,1,L=>'<ul class="list">'+L.map(p=>`<li><strong>${p[4]?`<a href="${p[4]}">${E(p[0])}</a>`:E(p[0])}</strong>, ${E(p[1])}<small>${E(p[2])}</small>${p[3]?`<small>${E(p[3])}</small>`:''}</li>`).join('')+'</ul>');
}
/* news */
if($('nlist')){let nk='',nn=8;const nks=['','Paper','Award','Funding','People','Event'],nl=['All','Papers','Awards','Funding','People','Events'];$('ntabs').innerHTML=nks.map((k,i)=>`<button class="chip" data-k="${k}">${nl[i]}</button>`).join('');
const news=()=>{const m=NEWS.filter(n=>!nk||n.k===nk);press($('ntabs'),$('ntabs').querySelector(`[data-k="${nk}"]`));$('nlist').innerHTML=m.slice(0,nn).map(day).join('');$('nmore').hidden=m.length<=nn};
$('ntabs').onclick=e=>{const b=e.target.closest('button');if(b){nk=b.dataset.k;nn=8;news()}};$('nmore').onclick=()=>{nn=999;news()};news();}
})();
