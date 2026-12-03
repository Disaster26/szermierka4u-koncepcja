(function(){
var top=document.getElementById('top'),b=document.getElementById('burger'),nav=document.getElementById('nav');
function sc(){top.classList.toggle('on',scrollY>40)}addEventListener('scroll',sc,{passive:true});sc();
b.addEventListener('click',function(){var o=document.body.classList.toggle('menu-on');b.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.closest('a')){document.body.classList.remove('menu-on');b.setAttribute('aria-expanded','false')}});
var rk=document.getElementById('rok');if(rk)rk.textContent=new Date().getFullYear();
// przeciaganie mysza
function drag(el){var d=false,x0,s0,m=0;
 el.addEventListener('mousedown',function(e){d=true;m=0;x0=e.pageX;s0=el.scrollLeft;el.classList.add('drag');e.preventDefault()});
 addEventListener('mousemove',function(e){if(!d)return;var dx=e.pageX-x0;m=Math.max(m,Math.abs(dx));el.scrollLeft=s0-dx});
 addEventListener('mouseup',function(){if(!d)return;d=false;el.classList.remove('drag');
  var w=el.firstElementChild?el.firstElementChild.getBoundingClientRect().width:0;});
 el.addEventListener('click',function(e){if(m>6){e.preventDefault();e.stopPropagation()}},true);
}
function step(el){var f=el.firstElementChild;if(!f)return el.clientWidth;var g=parseFloat(getComputedStyle(el).columnGap)||0;return f.getBoundingClientRect().width+g}
// karuzele w kartach
document.querySelectorAll('.car').forEach(function(c){var tr=c.querySelector('.tr'),n=tr.children.length;drag(tr);if(n<2)return;
 var lc=document.createElement('span');lc.className='lc';c.appendChild(lc);
 var pv=document.createElement('button'),nx=document.createElement('button');
 pv.className='ar pv';nx.className='ar nx';pv.setAttribute('aria-label',(document.documentElement.lang=='en'?'Previous photo':'Poprzednie zdjęcie'));nx.setAttribute('aria-label',(document.documentElement.lang=='en'?'Next photo':'Następne zdjęcie'));
 pv.innerHTML='<svg viewBox="0 0 16 16"><path d="M10 2L4 8l6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
 nx.innerHTML='<svg viewBox="0 0 16 16"><path d="M6 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
 c.appendChild(pv);c.appendChild(nx);
 function i(){return Math.round(tr.scrollLeft/tr.clientWidth)}
 function up(){lc.textContent=(i()+1)+' / '+n}
 function go(k){var j=(i()+k+n)%n;tr.scrollTo({left:j*tr.clientWidth,behavior:'smooth'})}
 pv.onclick=function(){go(-1)};nx.onclick=function(){go(1)};
 tr.addEventListener('scroll',up,{passive:true});up();
 addEventListener('mouseup',function(){if(tr.classList.contains('drag'))return;setTimeout(function(){tr.scrollTo({left:i()*tr.clientWidth,behavior:'smooth'})},0)});
});
['arch','pas'].forEach(function(id){var el=document.getElementById(id);if(el)drag(el)});
document.querySelectorAll('.row').forEach(drag);
document.querySelectorAll('.ctrl').forEach(function(c){var el=document.getElementById(c.dataset.for);if(!el)return;
 c.querySelector('.pv').onclick=function(){el.scrollBy({left:-step(el),behavior:'smooth'})};
 c.querySelector('.nx').onclick=function(){el.scrollBy({left:step(el),behavior:'smooth'})};});
// mapa po przewinieciu
var mp=document.getElementById('mapa');
if(mp)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();var f=document.createElement('iframe');f.title=(document.documentElement.lang=='en'?'Map: ul. Krasińskiego 30B, Wrocław':'Mapa: ul. Krasińskiego 30B, Wrocław');f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.src='https://www.google.com/maps?q=Krasi%C5%84skiego+30B,+Wroc%C5%82aw&z=16&output=embed';mp.appendChild(f)}},{rootMargin:'300px'}).observe(mp);
var fm=document.getElementById('form');if(fm)fm.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block'});
})();
