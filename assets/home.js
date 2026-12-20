/* Home: caminhar até a porta ao rolar e acender a vitrine */
{
const cenas=document.querySelectorAll('.cena'),rua=document.getElementById('inicio'),c=document.getElementById('cenario'),top=document.getElementById('top'),noite=document.getElementById('noite');
const mede=()=>cenas.forEach(x=>x.style.setProperty('--c',x.clientWidth+'px'));
mede();addEventListener('resize',mede);
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pedido=false;
const anda=()=>{
 pedido=false;
 const p=calmo?(scrollY>innerHeight*.6?1:0):Math.min(1,Math.max(0,scrollY/(rua.offsetHeight-innerHeight)));
 if(!calmo){c.style.setProperty('--p',p);c.style.setProperty('--z',1+p*p*3.4);c.style.setProperty('--k',Math.max(0,(p-.58)/.4))}
 top.classList.toggle('solido',p>.66);
};
anda();addEventListener('scroll',()=>{if(!pedido){pedido=true;requestAnimationFrame(anda)}},{passive:true});
if(!calmo&&'IntersectionObserver' in window){
 noite.classList.add('apagada');
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){noite.classList.remove('apagada');o.disconnect()}},{threshold:.35}).observe(noite);
}
}
