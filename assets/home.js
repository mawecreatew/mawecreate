/* Home: caminhar até a porta ao rolar e acender a vitrine */
{
const rua=document.getElementById('inicio'),c=document.getElementById('cenario'),top=document.getElementById('top'),noite=document.getElementById('noite');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pedido=false;
const anda=()=>{
 pedido=false;
 const p=scrollY>60?1:0;
 
 top.classList.toggle("solido",p>0);
};
anda();addEventListener('scroll',()=>{if(!pedido){pedido=true;requestAnimationFrame(anda)}},{passive:true});
if(noite&&!calmo&&'IntersectionObserver' in window){
 noite.classList.add('apagada');
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){noite.classList.remove('apagada');o.disconnect()}},{threshold:.35}).observe(noite);
}
}
