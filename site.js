/* shared by the pages: the language, and the short story every app tells */
const $=i=>document.getElementById(i),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');

/* every app tells a short story once, when it comes into view */
const seen=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);e.target.closest('.app').play()}}),{threshold:.6});
document.querySelectorAll('.app').forEach(s=>{
  const logo=s.querySelector('perecix-logo'),steps=[...s.querySelectorAll('.story button')];let timer;
  const show=i=>{logo.setAttribute('status',steps[i].dataset.s);steps.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  steps.forEach((b,i)=>b.onclick=()=>{clearTimeout(timer);show(i)});
  s.play=()=>{if(calm.matches)return;let i=0;const next=()=>{if(++i<steps.length){show(i);timer=setTimeout(next,2600)}};timer=setTimeout(next,1300)};
  show(0);seen.observe(s.querySelector('.tile'));
});

const TITLE={hu:document.title,en:document.querySelector('title').dataset.titleEn};
function lang(l){root.lang=l;document.title=TITLE[l];$('hu').setAttribute('aria-pressed',l==='hu');$('en').setAttribute('aria-pressed',l==='en');
  document.querySelectorAll('a[data-in]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',l);a.href=u});dispatchEvent(new Event('language'))}
const pick=l=>{lang(l);history.replaceState(null,'','?lang='+l+location.hash)};
$('hu').onclick=()=>pick('hu');$('en').onclick=()=>pick('en');
const q=new URLSearchParams(location.search).get('lang');lang(q==='hu'||q==='en'?q:(navigator.language||'').startsWith('hu')?'hu':'en');
