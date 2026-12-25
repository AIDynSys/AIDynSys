/* Citation window. Any button with data-c (index in PUBS) or data-cite (start of a paper's title) opens it.
   Everything is built from data/publications.js, so there is nothing else to maintain. */
(function(){
const FORMATS=['BibTeX','IEEE','APA','MLA','RIS'],MONTH='(?:Jan|Feb|Mar|Apr|May|June?|July?|Aug|Sept?|Oct|Nov|Dec)[a-z]*\\.?';
const CUT=new RegExp(',\\s*(?:vol\\.|pp\\.|Editors:|in press|'+MONTH+'\\s+(?:\\d+,\\s*)?\\d{4}|\\d{4}\\b)');
const SMALL=['a','an','the','on','of','in','for','to','and'];
function read(p){
 const r={title:p.t,year:p.y||'',kind:p.k,authors:p.a?p.a.split(/,\s*(?:and\s+)?|\s+and\s+/).filter(Boolean).map(n=>{const w=n.trim().split(/\s+/);return{last:w.pop(),first:w.join(' ')}}):[]};
 let v=p.v||'',m;
 if(m=v.match(/\s*\(((?:accepted)[^)]*)\)\s*$/i)){r.note=m[1];v=v.slice(0,m.index)}
 if(/,\s*in press/.test(v))r.note='In press';
 if(m=v.match(/vol\.\s*(\d+)(?:\((\d+)\))?/)||v.match(/,\s*(?:vol\.\s*)?(\d+)\((\d+)\):/)){r.vol=m[1];r.no=m[2]}
 if(m=v.match(/pp\.\s*(e?\d+)(?:\s*[-–]\s*(\d+))?/)||v.match(/\(\d+\):\s*(\d+)/)){r.from=m[1];r.to=m[2]}
 if(m=v.match(/Editors:\s*(.*?),\s*((?:Springer|CRC)[^,]*)/)){r.editors=m[1].split(/,\s*(?:and\s+)?|\s+and\s+/).filter(Boolean);r.publisher=m[2]}
 m=v.match(CUT);let where=(m?v.slice(0,m.index):v).trim();if(/^\d{4}$/.test(where))where='';
 if(p.k==='Journal'&&(m=where.match(/^(.*),\s*(Elsevier|Springer|The Royal Society of Chemistry)$/))){where=m[1];r.publisher=m[2]}
 if(p.k==='Book'){r.publisher=where;where=''}
 r.where=where;
 for(const l of p.l||[]){if(m=l[1].match(/arxiv\.org\/(?:abs|pdf)\/([\d.]+\d)/))r.arxiv=m[1];else if(!r.doi&&(m=l[1].match(/\b(10\.\d{4,9}\/[^?#\s]+)/)))r.doi=m[1]}
 r.url=r.doi?'https://doi.org/'+r.doi:r.arxiv?'https://arxiv.org/abs/'+r.arxiv:'';
 r.article=['Journal','Magazine'].includes(p.k);r.meeting=['Conference','Workshop'].includes(p.k);
 if(!where&&r.arxiv)r.where='arXiv:'+r.arxiv;
 return r}
const initials=(n,gap)=>n.split(/\s+/).filter(Boolean).map(w=>w.split('-').map(x=>x[0].toUpperCase()+'.').join('-')).join(gap);
const list=(a,last)=>a.length<2?a.join(''):a.length===2?a.join(last.replace(/^,/,'')):a.slice(0,-1).join(', ')+last+a[a.length-1];
const span=(r,d)=>r.from?r.from+(r.to?d+r.to:''):'';
const end=s=>/[.?!]$/.test(s)?s:s+'.';
const tex=s=>s.replace(/([&%$#_])/g,'\\$1').replace(/–/g,'--');
const make={
 BibTeX(r){const w=r.title.toLowerCase().replace(/[^a-z0-9\s]/g,'').split(/\s+/).filter(x=>x&&!SMALL.includes(x))[0]||'',
  key=((r.authors[0]||{last:'aidynsys'}).last.toLowerCase().replace(/[^a-z]/g,''))+r.year+w,
  type=r.article?'article':r.meeting?'inproceedings':r.kind==='Chapter'?'incollection':r.kind==='Book'?'book':'misc',
  title=tex(r.title).replace(/[A-Za-z0-9-]*[A-Z0-9][A-Za-z0-9-]*[A-Z][A-Za-z0-9-]*/g,'{$&}'),
  f=[['title',title],['author',r.authors.map(a=>a.first?a.last+', '+a.first:a.last).join(' and ')],[r.article?'journal':type==='misc'?'howpublished':'booktitle',tex(r.where)],['editor',(r.editors||[]).join(' and ')],['volume',r.vol],['number',r.no],['pages',span(r,'--')],['year',r.year],['publisher',r.publisher&&tex(r.publisher)],['doi',r.doi],['eprint',r.arxiv],['archivePrefix',r.arxiv&&'arXiv'],['note',r.note||(type==='misc'&&!r.arxiv?'Preprint':'')]];
  return `@${type}{${key},\n`+f.filter(x=>x[1]).map(x=>`  ${x[0]} = {${x[1]}}`).join(',\n')+'\n}'},
 IEEE(r){const a=list(r.authors.map(x=>(x.first?initials(x.first,' ')+' ':'')+x.last),', and '),book=r.kind==='Book',
  parts=[(r.meeting||r.kind==='Chapter')&&r.where?'in '+r.where:r.where,r.editors&&list(r.editors.map(n=>{const w=n.split(' '),l=w.pop();return initials(w.join(' '),' ')+' '+l}),', and ')+', Eds.',r.article?'':r.publisher,r.vol&&'vol. '+r.vol,r.no&&'no. '+r.no,r.from&&(r.to?'pp. ':'p. ')+span(r,'–'),r.year||'n.d.',r.note&&r.note.toLowerCase(),r.doi&&'doi: '+r.doi].filter(Boolean).join(', ');
  return (a?a+', ':'')+(book?r.title+'. ':`“${r.title}${/[?!]$/.test(r.title)?'':','}” `)+end(parts)},
 APA(r){const a=list(r.authors.map(x=>x.last+(x.first?', '+initials(x.first,' '):'')),', & ').replace(/^([^,]+, [^,&]+) & /,'$1, & '),y=`(${r.year||'n.d.'})`;
  let w=r.where;if(r.kind==='Chapter')w='In '+(r.editors?list(r.editors.map(n=>{const p=n.split(' '),l=p.pop();return initials(p.join(' '),' ')+' '+l}),', & ')+' (Eds.), ':'')+w;else if(r.meeting&&w)w='In '+w;
  if(r.article){w+=(r.vol?', '+r.vol+(r.no?`(${r.no})`:''):'')+(r.from?', '+span(r,'–'):'')}else if(r.from)w+=` (pp. ${span(r,'–')})`;
  return [a?`${a} ${y}.`:'',end(r.title),a?'':y+'.',w&&end(w),r.publisher&&!r.article&&end(r.publisher),r.note&&end(r.note),r.url].filter(Boolean).join(' ')},
 MLA(r){const n=r.authors,f=x=>x.first?x.last+', '+x.first:x.last,a=!n.length?'':n.length===1?f(n[0]):n.length===2?`${f(n[0])}, and ${(n[1].first+' '+n[1].last).trim()}`:f(n[0])+', et al',
  parts=[r.where,r.editors&&'edited by '+list(r.editors,', and '),r.vol&&'vol. '+r.vol,r.no&&'no. '+r.no,r.article?'':r.publisher,r.year||'n.d.',r.from&&(r.to?'pp. ':'p. ')+span(r,'–'),r.note&&r.note.toLowerCase(),r.url].filter(Boolean).join(', ');
  return (a?end(a)+' ':'')+(r.kind==='Book'?end(r.title):`“${end(r.title)}”`)+' '+end(parts)},
 RIS(r){const t=r.kind==='Magazine'?'MGZN':r.article?'JOUR':r.meeting?'CONF':r.kind==='Chapter'?'CHAP':r.kind==='Book'?'BOOK':'GEN',L=[['TY',t]];
  r.authors.forEach(a=>L.push(['AU',a.first?a.last+', '+a.first:a.last]));L.push(['TI',r.title],['T2',r.where]);(r.editors||[]).forEach(e=>{const w=e.split(' '),l=w.pop();L.push(['A2',l+', '+w.join(' ')])});
  L.push(['PY',r.year],['VL',r.vol],['IS',r.no],['SP',r.from],['EP',r.to],['PB',r.publisher],['DO',r.doi],['UR',r.url],['N1',r.note]);return L.filter(x=>x[1]).map(x=>x[0]+'  - '+x[1]).join('\n')+'\nER  - '}};
let box,paper,format='BibTeX';try{format=FORMATS.find(f=>f===localStorage.getItem('cite'))||format}catch(e){}
const q=s=>box.querySelector(s);
function show(){const r=read(paper);q('.cite-t').textContent=paper.t;q('pre').textContent=make[format](r);q('pre').classList.toggle('code',/BibTeX|RIS/.test(format));
 box.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===format));q('.cite-d').hidden=!/BibTeX|RIS/.test(format);q('.cite-d').textContent='Download '+(format==='RIS'?'.ris':'.bib');q('.cite-c').textContent='Copy'}
function build(){box=document.createElement('dialog');box.className='cite';box.setAttribute('aria-labelledby','cite-h');
 box.innerHTML=`<div class="cite-in"><h2 id="cite-h">Cite this work</h2><p class="cite-t"></p><div class="row" role="group" aria-label="Citation format">${FORMATS.map(f=>`<button class="chip" type="button" data-f="${f}">${f}</button>`).join('')}</div><pre tabindex="0"></pre><div class="row"><button class="btn p cite-c" type="button">Copy</button><button class="btn cite-d" type="button"></button><button class="btn cite-x" type="button">Close</button></div></div>`;
 document.body.append(box);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.cite-x'))return box.close();
  const f=e.target.closest('[data-f]');if(f){format=f.dataset.f;try{localStorage.setItem('cite',format)}catch(x){}return show()}
  if(e.target.closest('.cite-c')){const b=q('.cite-c'),say=t=>{b.textContent=t;setTimeout(()=>b.textContent='Copy',1500)},pick=()=>{const s=getSelection();s.removeAllRanges();const g=document.createRange();g.selectNodeContents(q('pre'));s.addRange(g);say('Selected, press Ctrl/Cmd+C')};
   navigator.clipboard?navigator.clipboard.writeText(q('pre').textContent).then(()=>say('Copied'),pick):pick()}
  if(e.target.closest('.cite-d')){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([q('pre').textContent+'\n'],{type:'text/plain'}));a.href=u;a.download=(make.BibTeX(read(paper)).match(/\{(.*?),/)||[,'citation'])[1]+(format==='RIS'?'.ris':'.bib');a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-c],[data-cite]');if(!b)return;const p=b.dataset.cite?PUBS.find(x=>x.t.toLowerCase().startsWith(b.dataset.cite.toLowerCase())):PUBS[b.dataset.c];if(!p)return;if(!box)build();paper=p;show();box.showModal()});
window.CITE={read,make};
})();
