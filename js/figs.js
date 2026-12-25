/* Diagrams on the funded project cards, one per project id in data/site.js.
   Classes: a = red, b = grey, d = dashed, t = text, q = small text. Colors are in css/site.css (.fig). */
(function(){
const box=(x,y,w,h,k,...s)=>`<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`+s.map((v,i)=>T(x+w/2,y+h/2+4.5+(i-(s.length-1)/2)*16,v)).join('');
const T=(x,y,s,k='')=>`<text class="t ${k}" x="${x}" y="${y}">${s}</text>`;
const P=(d,k)=>`<path class="${k}" d="${d}"/>`;
/* line with an arrow head at the end; last segment sets the direction */
const A=(k,...p)=>{const [x,y]=p[p.length-1],[u,v]=p[p.length-2],g=Math.atan2(y-v,x-u),h=n=>`${(x-8*Math.cos(g+n)).toFixed(1)} ${(y-8*Math.sin(g+n)).toFixed(1)}`;return P('M'+p.map(q=>q.join(' ')).join('L'),k)+P(`M${h(.45)}L${x} ${y}L${h(-.45)}`,k.replace('d',''))};
const C=(x,y,r,k)=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}"/>`;
const man=(x,y,k)=>C(x,y-9,6.5,k)+P(`M${x-12} ${y+13}a12 12 0 0 1 24 0z`,k+' f');
const F={};

/* two sources compete for the same network */
(()=>{const n=[[122,58],[118,108],[158,34],[160,84],[158,136],[200,56],[202,112],[212,146],[240,34],[244,86],[250,130]],red=[0,1,2,3,4],mid=[5,6];
 const e=[[0,1],[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6],[4,7],[5,8],[5,9],[6,9],[6,7],[7,10],[8,9],[9,10]];
 F.competition=['Two sources, one false and one authentic, compete for the people in a network',
  e.map(([i,j])=>P(`M${n[i]}L${n[j]}`,red.includes(i)&&red.includes(j)?'a':'b')).join('')+
  A('a',[62,75],[109,61])+A('a',[62,91],[106,103])+A('b',[308,75],[253,41])+A('b',[306,86],[257,86])+
  n.map(([x,y],i)=>`<circle class="bg" cx="${x}" cy="${y}" r="8"/>`+(mid.includes(i)?C(x,y,8,'b')+`<path class="a s" d="M${x} ${y-8}a8 8 0 0 0 0 16z"/>`:C(x,y,8,(red.includes(i)?'a':'b')+' s'))).join('')+
  man(42,84,'a')+man(328,84,'b')+T(42,122,'False')+T(42,138,'source')+T(328,122,'Authentic')+T(328,138,'source')+T(185,178,'People in a network','q')]})();

/* attacker changes the reward on its way back to the learner */
F.vulnerability=['A learning controller drives a physical system while an attacker alters the reward it learns from',
 box(22,28,128,50,'b','Learning-based','controller')+box(220,28,128,50,'b','Physical','system')+
 A('b',[150,53],[219,53])+T(185,44,'action','q')+
 P('M284 78V138H211','b')+T(284,157,'true reward','q')+
 box(159,120,52,36,'a','Attack')+
 A('a d',[159,138],[86,138],[86,79])+T(86,157,'false reward','q r')];

/* mixed vehicles, uncertain positions, few links */
(()=>{const v=[[70,62],[186,38],[300,68],[118,132],[250,136]];
 const air=(x,y)=>P(`M${x-11} ${y-6}L${x+11} ${y+6}M${x-11} ${y+6}L${x+11} ${y-6}`,'a')+[[-11,-6],[11,-6],[-11,6],[11,6]].map(([i,j])=>C(x+i,y+j,4.5,'a')).join('');
 const car=(x,y)=>`<rect class="b" x="${x-13}" y="${y-8}" width="26" height="12" rx="3"/>`+C(x-7,y+7,4,'b s')+C(x+7,y+7,4,'b s');
 const boat=(x,y)=>P(`M${x-15} ${y+1}H${x+15}L${x+9} ${y+10}H${x-9}z`,'b f')+P(`M${x} ${y+1}V${y-12}L${x+9} ${y-2}H${x}`,'b');
 const el=(i,r)=>`<ellipse class="b d n" cx="${v[i][0]}" cy="${v[i][1]}" rx="33" ry="23" transform="rotate(${r} ${v[i]})"/>`;
 F.vistas=['Aerial, ground and surface vehicles with uncertain positions coordinate over a few links',
  P('M104 55L152 43M219 46L267 60M84 84L102 110M152 133L216 135M288 91L265 115','a')+
  el(0,-12)+el(1,8)+el(2,-10)+el(3,10)+el(4,-8)+air(...v[0])+air(...v[2])+car(...v[1])+car(...v[4])+boat(...v[3])+
  T(185,92,'few messages','q')+T(185,178,'Different vehicles, uncertain surroundings','q')]})();

/* people inside the loop */
F.cps=['A person and a learning controller guide a networked physical system together',
 man(56,48,'a')+T(56,82,'Person')+box(130,26,110,50,'a','Learning','and control')+
 A('a',[78,51],[129,51])+T(103,42,'intent','q')+
 A('b',[240,51],[296,51],[296,107])+A('b',[222,132],[56,132],[56,91])+T(139,151,'feedback','q')+A('b',[185,132],[185,77])+
 [[262,132],[296,118],[330,132],[296,150]].map(([x,y],i,l)=>P(`M${x} ${y}L${l[(i+1)%4]}`,'b')).join('')+
 [[262,132],[296,118],[330,132],[296,150]].map(([x,y])=>`<circle class="bg" cx="${x}" cy="${y}" r="7"/>`+C(x,y,7,'b s')).join('')+
 P('M222 132H255','b')+T(296,178,'Networked system')];

/* clinical knowledge checks what the model says */
F.eager=['Clinical knowledge acts as a guardrail between a generative model and the answer a patient sees',
 man(34,52,'b')+T(34,86,'Patient')+box(84,28,86,46,'b','Generative','AI')+
 A('b',[54,51],[83,51])+A('b',[170,51],[199,51])+
 P('M228 22L254 31V53Q254 72 228 82Q202 72 202 53V31z','a f')+P('M217 51L225 60L240 42','a')+
 A('b',[255,51],[283,51])+box(284,28,76,46,'b','Safe','answer')+
 A('a',[228,112],[228,84])+
 [[228,120],[196,140],[260,140],[228,152]].map(([x,y],i,l)=>P(`M${x} ${y}L${l[[1,3,0,2][i]]}`,'a')).join('')+P('M228 120V152','a')+
 [[228,120],[196,140],[260,140],[228,152]].map(([x,y])=>`<circle class="bg" cx="${x}" cy="${y}" r="7"/>`+C(x,y,7,'a s')).join('')+
 T(228,180,'Clinical knowledge graph')+A('a d',[207,67],[207,96],[127,96],[127,75])+T(158,113,'unsafe: try again','q r')];

window.FIGS=id=>F[id]?`<svg class="fig" viewBox="0 0 370 190" role="img" aria-label="${F[id][0]}">${F[id][1]}</svg>`:'';
})();
