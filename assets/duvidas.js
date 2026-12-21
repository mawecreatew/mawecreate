/* Dúvidas em abas: todas as perguntas continuam na página, mas só um grupo aparece por vez */
(()=>{
 const gs=[...document.querySelectorAll('#duvidas .faqg')];if(gs.length<2)return;
 const abas=document.createElement('div');abas.className='abas';abas.setAttribute('role','tablist');
 gs.forEach((g,i)=>{
  const h=g.querySelector('h3'),b=document.createElement('button');
  b.type='button';b.textContent=h.textContent;b.setAttribute('role','tab');b.setAttribute('aria-selected',i===0);
  b.onclick=()=>{gs.forEach((x,k)=>x.hidden=k!==i);[...abas.children].forEach((x,k)=>x.setAttribute('aria-selected',k===i))};
  abas.appendChild(b);g.hidden=i!==0;
 });
 gs[0].before(abas);
 document.getElementById('duvidas').classList.add('com-abas');
})();
