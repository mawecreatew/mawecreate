/* Fotos que abrem como uma porta de duas folhas quando entram na tela */
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const fotos=[...document.querySelectorAll('.sc img,.arco img')];
 if(!fotos.length)return;
 fotos.forEach((f,i)=>{f.classList.add('porta-foto');f.style.setProperty('--ad',((i%4)*0.12)+'s')});
 // observa a moldura, porque a foto fechada não tem área visível
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target._foto.classList.add('aberta');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px',threshold:.15});
 fotos.forEach(f=>{const m=f.parentElement;m._foto=f;io.observe(m)});
})();
