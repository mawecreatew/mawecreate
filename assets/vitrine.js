/* Vitrine de projetos: um celular com o site rolando.
   Cada projeto é um <img data-src> (imagem longa em assets/rolagem) ou um
   <video data-src> (gravação de tela em assets/videos) dentro de #tela,
   mais um <article class="vi"> com o mesmo data-i. */
(()=>{
 const tela=document.getElementById('tela');if(!tela)return;
 const imgs=[...tela.querySelectorAll('img,video')],itens=[...document.querySelectorAll('.vt-info .vi')];
 const bts=[...document.querySelectorAll('#filters button')],cont=document.getElementById('cont');
 const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const VEL=60; // pixels por segundo
 let lista=itens.map((_,i)=>i),pos=0,anim=null,timer=null,visivel=false;

 const carrega=i=>{const im=imgs[i];if(im&&!im.getAttribute('src')){im.src=im.dataset.src;if(im.tagName==='VIDEO')im.preload='auto'}};
 const para=()=>{if(anim){anim.cancel();anim=null}clearTimeout(timer)};

 const roda=()=>{
  para();
  const i=lista[pos],im=imgs[i];
  if(im.tagName==='VIDEO'){
   // gravação de tela: toca uma vez e passa para o próximo
   im.currentTime=0;
   anim={pause:()=>im.pause(),play:()=>{im.play().catch(()=>{})},cancel:()=>{im.pause()},get playState(){return im.ended?'finished':im.paused?'paused':'running'}};
   im.onended=()=>{timer=setTimeout(proximo,1000)};
   if(visivel&&!calmo)anim.play();else im.pause();
   return;
  }
  const vai=()=>{
   if(!visivel||calmo)return;
   const desk=im.classList.contains('desk');
   const dist=desk?im.offsetWidth-tela.clientWidth:im.offsetHeight-tela.clientHeight;
   if(dist<=0){timer=setTimeout(proximo,5000);return}
   const dur=Math.max(6,dist/VEL)*1000;
   anim=im.animate([{transform:'translate(0,0)'},{transform:desk?`translateX(${-dist}px)`:`translateY(${-dist}px)`}],{duration:dur,delay:900,easing:'cubic-bezier(.45,.05,.55,.95)',fill:'forwards'});
   anim.onfinish=()=>{timer=setTimeout(proximo,1400)};
  };
  if(im.complete&&im.naturalHeight)vai();else im.onload=vai;
 };

 const mostra=()=>{
  const i=lista[pos];
  imgs.forEach((im,k)=>{im.classList.toggle('on',k===i);if(k!==i){if(im.tagName==='VIDEO')im.pause();else im.getAnimations().forEach(a=>a.cancel())}});
  itens.forEach((it,k)=>it.hidden=k!==i);
  cont.textContent=String(pos+1).padStart(2,'0')+' / '+String(lista.length).padStart(2,'0');
  carrega(i);carrega(lista[(pos+1)%lista.length]);
  roda();
 };
 const retoma=()=>{if(anim&&anim.playState==='paused')anim.play();else if(anim&&anim.playState==='finished'){clearTimeout(timer);timer=setTimeout(proximo,1400)}else if(!anim)roda()};
 const proximo=()=>{pos=(pos+1)%lista.length;mostra()};
 const anterior=()=>{pos=(pos-1+lista.length)%lista.length;mostra()};

 document.getElementById('prox').addEventListener('click',proximo);
 document.getElementById('ant').addEventListener('click',anterior);
 bts.forEach(b=>b.addEventListener('click',()=>{
  const c=b.dataset.c;
  bts.forEach(x=>x.setAttribute('aria-pressed',x===b));
  lista=itens.map((it,i)=>i).filter(i=>c==='Todos'||itens[i].dataset.c===c);
  pos=0;mostra();
 }));

 // arrastar no celular para trocar
 let x0=null;
 const cel=document.getElementById('cel');
 cel.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 cel.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>45)(d<0?proximo:anterior)()});
 // pausa com o mouse em cima
 cel.addEventListener('mouseenter',()=>{if(anim)anim.pause();clearTimeout(timer)});
 cel.addEventListener('mouseleave',retoma);

 // só roda quando a seção está na tela
 if('IntersectionObserver' in window){
  new IntersectionObserver(es=>es.forEach(e=>{
   visivel=e.isIntersecting;
   if(visivel){carrega(lista[pos]);retoma()}
   else{if(anim)anim.pause();clearTimeout(timer)}
  }),{threshold:.25}).observe(cel);
 }else{visivel=true}
 mostra();
})();
