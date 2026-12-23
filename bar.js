/* the bar at the top of every page: the menu on a phone, the list of the apps on a wide screen */
{const bar=document.querySelector('.bar'),both=['open','pick'].map(i=>document.getElementById(i)),set=(b,on)=>b.setAttribute('aria-expanded',on),shut=()=>both.forEach(b=>set(b,false));
both.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-expanded')!=='true';shut();set(b,on)}));
addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('#menu a'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const b=both.find(b=>b.getAttribute('aria-expanded')==='true');if(b){shut();b.focus()}}});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))shut()});
const moved=()=>bar.classList.toggle('moved',scrollY>8);addEventListener('scroll',moved,{passive:true});moved();
const tab=bar.querySelector('.tabs [aria-current]');if(tab)tab.parentNode.scrollLeft=tab.offsetLeft-(innerWidth-tab.offsetWidth)/2}
