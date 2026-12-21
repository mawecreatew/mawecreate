/* Cenas: cada seção sai de cena subindo e encolhendo de leve,
   enquanto a próxima surge por trás dela. Acompanha o scroll real,
   não prende a rolagem e desliga com prefers-reduced-motion. */
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const main=document.querySelector('main');if(!main)return;
 const secs=[...main.children].filter(e=>e.tagName==='SECTION');
 const foot=document.querySelector('body>footer');if(foot)secs.push(foot);
 if(secs.length<2)return;

 // perfis diferentes para as transições não ficarem iguais
 // s: quanto encolhe | lift: quanto sobe a mais (vh) | r: arredondado (px) | d: de quanto a próxima surge por trás (vh) | o: origem do encolhimento
 const P=[
  {s:.07,lift:10,r:36,d:22,o:'50% 100%'},
  {s:.035,lift:6,r:28,d:14,o:'50% 100%'},
  {s:.05,lift:8,r:32,d:18,o:'50% 85%'},
  {s:.025,lift:5,r:22,d:12,o:'50% 100%'}
 ];
 const n=secs.length;
 secs.forEach((el,i)=>{
  el.classList.add('palco');
  el.style.zIndex=String(n-i+1);
  el.style.transformOrigin=P[i%P.length].o;
 });
 document.documentElement.classList.add('cenas');

 let h=innerHeight,cel=innerWidth<760,tick=false,L=[];
 // posições sem transformação, para o cálculo não brigar com o próprio efeito
 const mede=()=>{secs.forEach(e=>{e.style.transform='';e.style.clipPath=''});const y=scrollY;L=secs.map(e=>{const r=e.getBoundingClientRect();return{t:r.top+y,b:r.bottom+y}})};
 const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const cl=v=>v<0?0:v>1?1:v;

 const frame=()=>{
  tick=false;
  const y=scrollY,R=L.map(l=>({top:l.t-y,bottom:l.b-y}));
  for(let i=0;i<n;i++){
   const el=secs[i],r=R[i],p=P[i%P.length],k=cel?.45:1;
   // saída: começa quando o fim da seção chega ao fim da tela
   let out=0;
   if(i<n-1&&r.bottom<h&&r.bottom>-h*.2)out=ease(cl(1-r.bottom/h));
   else if(i<n-1&&r.bottom<=-h*.2)out=1;
   // entrada: a seção começa deslocada para cima, escondida atrás da anterior
   let inn=1;
   if(i>0){const prev=R[i-1];inn=ease(cl(1-prev.bottom/h));}
   const pp=i>0?P[(i-1)%P.length]:p;
   const ty=-(out*p.lift*k*h/100)-((1-inn)*pp.d*k*h/100*(i>0?1:0));
   const sc=1-out*p.s*k;
   const rad=out*p.r*(cel?.6:1);
   if(r.bottom<-h*.25||r.top>h*1.25){ if(el.style.transform||el.style.boxShadow){el.style.transform='';el.style.clipPath='';el.style.boxShadow=''} continue }
   el.style.transform=(ty||sc<1)?`translate3d(0,${ty.toFixed(1)}px,0) scale(${sc.toFixed(4)})`:'';
   const sh=i>0?(1-inn)*.16:0;
   el.style.boxShadow=sh>.005?`inset 0 0 0 100vmax rgba(46,29,21,${sh.toFixed(3)})`:'';
   el.style.clipPath=rad>.5?`inset(0 round 0 0 ${rad.toFixed(1)}px ${rad.toFixed(1)}px)`:'';
  }
 };
 const pede=()=>{if(!tick){tick=true;requestAnimationFrame(frame)}};
 addEventListener('scroll',pede,{passive:true});
 addEventListener('resize',()=>{h=innerHeight;cel=innerWidth<760;mede();pede()});
 addEventListener('load',()=>{mede();frame()});
 if('ResizeObserver' in window){let t;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>{mede();frame()},120)}).observe(main)}
 mede();frame();
})();
