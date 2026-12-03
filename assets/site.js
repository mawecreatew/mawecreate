/* MaweCreate: menu do celular e aviso de cookies (usado em todas as páginas) */
{
const top=document.getElementById('top'),menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu&&top&&nav){
 menu.addEventListener('click',()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
 nav.addEventListener('click',e=>{if(e.target.tagName==='A'){top.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
}

/* Menu de serviços */
const dd=document.getElementById('dd'),ddb=document.getElementById('ddb');
if(dd&&ddb){
 const setDD=o=>{dd.classList.toggle('open',o);ddb.setAttribute('aria-expanded',o)};
 const desk=()=>matchMedia('(hover:hover) and (min-width:901px)').matches;
 ddb.addEventListener('click',e=>{e.stopPropagation();setDD(desk()?true:!dd.classList.contains('open'))});
 dd.addEventListener('mouseenter',()=>{if(desk())setDD(true)});
 dd.addEventListener('mouseleave',()=>{if(desk())setDD(false)});
 document.addEventListener('click',e=>{if(!dd.contains(e.target))setDD(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){setDD(false);ddb.focus()}});
}
/* Cookies: a escolha fica salva no navegador do visitante.
   O Microsoft Clarity só é carregado se o visitante aceitar. */
const KEY='mawe-cookies';
const get=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
const set=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
const CLARITY='zicl33ctrn';
let loaded=false;
const loadAnalytics=()=>{
 if(loaded)return;loaded=true;
 (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",CLARITY);
 window.clarity('consent');
};
const box=document.getElementById('cookie');
if(box){
 const choice=get();
 if(choice==='aceito')loadAnalytics();
 if(!choice)box.hidden=false;
 box.addEventListener('click',e=>{
  const b=e.target.closest('[data-c]');if(!b)return;
  set(b.dataset.c);box.hidden=true;
  if(b.dataset.c==='aceito')loadAnalytics();
 });
}
}

/* Movimento: entrada do topo, revelar ao rolar, luz que segue o mouse */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.add('js');
 // título do topo palavra por palavra
 const h1=document.querySelector('.hero h1');
 if(h1&&!reduce){
  let i=0;
  const wrap=node=>{
   [...node.childNodes].forEach(n=>{
    if(n.nodeType===3){
     const f=document.createDocumentFragment();
     n.textContent.split(/(\s+)/).forEach(t=>{
      if(!t)return;
      if(/^\s+$/.test(t)){f.append(t);return}
      const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',i++);s.textContent=t;f.append(s);
     });
     n.replaceWith(f);
    }else if(n.nodeType===1&&n.classList.contains('serif')){
     n.classList.add('wd');n.style.setProperty('--i',i++);
    }else if(n.nodeType===1)wrap(n);
   });
  };
  wrap(h1);
 }
 // revelar ao rolar
 const sel='main section .head, main section .card, main section .close, main section .segs, main .proj, main .step, main details, main .about, main .faq, footer .wrap > *, main section h2:not(.hero h2)';
 const items=[...document.querySelectorAll(sel)].filter(el=>!el.closest('.hero'));
 if(!reduce&&'IntersectionObserver' in window){
  const seen=new Map();
  items.forEach(el=>{
   const p=el.parentElement;const k=(seen.get(p)||0);seen.set(p,k+1);
   el.classList.add('rv');el.style.setProperty('--d',(Math.min(k,6)*0.08)+'s');
  });
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  items.forEach(el=>io.observe(el));
 }
 // luz e vitrine acompanhando o mouse (só no computador)
 const hero=document.querySelector('.hero'),stage=document.querySelector('.hero .stage');
 if(hero&&!reduce&&matchMedia('(hover:hover) and (min-width:901px)').matches){
  hero.addEventListener('pointermove',e=>{
   const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   hero.style.setProperty('--mx',(x*100)+'%');hero.style.setProperty('--my',(y*100)+'%');
   if(stage){stage.style.setProperty('--rx',((x-.5)*8)+'deg');stage.style.setProperty('--ry',((.5-y)*6)+'deg')}
  });
  hero.addEventListener('pointerleave',()=>{if(stage){stage.style.setProperty('--rx','0deg');stage.style.setProperty('--ry','0deg')}});
 }
})();
