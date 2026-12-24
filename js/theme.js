(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem('theme')}catch(e){}
if(!r.dataset.theme)r.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('theme'),m=document.getElementById('menu-b'),n=document.getElementById('menu');
if(b){if(r.hasAttribute('data-lock'))b.remove();else{var l=function(){b.textContent=r.dataset.theme==='dark'?'Light':'Dark'};l();b.onclick=function(){r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}l();dispatchEvent(new Event('themechange'))}}}
if(m){m.onclick=function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))};n.onclick=function(){n.classList.remove('open');m.setAttribute('aria-expanded',false)}}})})();
