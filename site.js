/* shared by the pages: the language, and the short story every app tells */
const $=i=>document.getElementById(i),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');

/* every app tells a short story once, when it comes into view */
const seen=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);e.target.closest('.app').play()}}),{threshold:.6});
document.querySelectorAll('.app:has(.story)').forEach(s=>{
  const logo=s.querySelector('perecix-logo'),steps=[...s.querySelectorAll('.story button')];let timer;
  const show=i=>{logo.setAttribute('status',steps[i].dataset.s);steps.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  steps.forEach((b,i)=>b.onclick=()=>{clearTimeout(timer);show(i)});
  s.play=()=>{if(calm.matches)return;let i=0;const next=()=>{if(++i<steps.length){show(i);timer=setTimeout(next,2600)}};timer=setTimeout(next,1300)};
  show(0);seen.observe(s.querySelector('.tile'));
});

/* the clip of an app: the one in the page's language plays, a click stops it */
const clip=document.querySelector('.clip');let still=calm.matches;
if(clip){const run=()=>clip.querySelectorAll('video').forEach(v=>v.offsetWidth&&!still?v.play().catch(()=>{}):v.pause());
  clip.onclick=()=>{still=!still;run()};addEventListener('language',run)}

/* the download button offers the installer for this machine; GitHub answers only so many questions an hour from one address, so the files known when the page was made are here too (an installed app updates itself) */
const KNOWN={'perecix-app':['0.1.3',{windows:'Perecix_0.1.3_x64-setup.exe',mac:'Perecix_0.1.3_universal.dmg'}],'perecix-safe':['1.1.0',{windows:'Perecix.Safe_1.1.0_x64-setup.exe',mac:'Perecix.Safe_1.1.0_universal.dmg',android:'perecix-safe-1.1.0.apk'}],'perecix-notes':['1.6.0',{windows:'Perecix.Notes_1.6.0_x64-setup.exe',mac:'Perecix.Notes_1.6.0_universal.dmg',android:'perecix-notes-1.6.0.apk'}],'perecix-scripts':['0.2.0',{windows:'Perecix.Scripts_0.2.0_x64-setup.exe',mac:'Perecix.Scripts_0.2.0_universal.dmg'}],'perecix-capture':['1.5.0',{windows:'Perecix.Capture_1.5.0_x64-setup.exe',mac:'Perecix.Capture_1.5.0_universal.dmg'}]};
const ua=navigator.userAgent,sys=/Android/.test(ua)?'android':/iPhone|iPad/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?'ios':/Windows/.test(ua)?'windows':/Mac/.test(ua)?'mac':'';
const FILE={windows:/_x64-setup\.exe$/,mac:/_(universal|aarch64)\.dmg$/,android:/^perecix.*\.apk$/},FOR={windows:'Windows',mac:'macOS',android:'Android'};
const HELP={hu:{windows:'Az első indításkor a Windows rákérdez, mert még új neki: További információ, majd Futtatás mindenképp.',mac:'Az első indítást a Mac külön engedélyhez köti: Rendszerbeállítások, Adatvédelem és biztonság, majd Megnyitás mindenképp.',android:'A telefon engedélyt kér a letöltött app telepítéséhez. Elég egyszer megadni.',ios:'iPhone-ra és iPadre még nincs. Nyisd meg ezt az oldalt a gépeden vagy egy androidos telefonon.',computer:'Ez az app számítógépre való. Nyisd meg ezt az oldalt a gépeden, és ott le tudod tölteni.'},
  en:{windows:'Windows asks before the first start, because it does not know the app yet: More info, then Run anyway.',mac:'Your Mac wants a one-time permission for the first start: System Settings, Privacy & Security, then Open Anyway.',android:'Your phone asks for permission to install a downloaded app. Once is enough.',ios:'Not on iPhone or iPad yet. Open this page on your computer or an Android phone.',computer:'This app is for computers. Open this page on yours to download it.'}};
/* Perecix itself is for computers; a phone is offered the apps that run on it */
document.querySelectorAll('[data-on]').forEach(g=>g.hidden=(g.dataset.on==='phone')!==(sys==='android'||sys==='ios'));
const gets=[...document.querySelectorAll('.get')].filter(g=>!g.closest('[hidden]')),found={};
const offer=()=>gets.forEach(g=>{const r=found[g.dataset.repo],p=g.querySelector('p');if(r){g.querySelector('a').href=r.url;g.querySelector('small').textContent=(sys==='mac'&&/aarch64/.test(r.url)?'macOS, Apple Silicon':FOR[sys])+' · '+r.version}
  const box=g.closest('.phone')||g;box.querySelector('.how')?.remove();const no=g.dataset.for==='computer'&&(sys==='android'||sys==='ios'),h=HELP[root.lang][no?'computer':sys];g.querySelector('a').hidden=no;if(h&&(r||no||sys==='ios'))(box===g?p:box.lastElementChild).insertAdjacentHTML('afterend','<p class="how"></p>'),box.querySelector('.how').textContent=h});
/* GitHub's answer is kept for ten minutes; an older version never takes the place of a newer one, wherever it comes from */
const older=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number),i=x.findIndex((n,k)=>n!==y[k]);return i>=0&&x[i]<(y[i]||0)};
const take=(repo,r)=>{if(!found[repo]||!older(r.version,found[repo].version))found[repo]=r};
if(FILE[sys])new Set(gets.map(g=>g.dataset.repo)).forEach(repo=>{
  const [v,files]=KNOWN[repo]||[],key='release '+repo;if(files?.[sys])found[repo]={version:v,url:'https://github.com/gyorgyreti/'+repo+'/releases/download/v'+v+'/'+files[sys]};
  let kept;try{kept=JSON.parse(sessionStorage.getItem(key))}catch{}
  if(kept?.version&&Date.now()-kept.at<6e5){take(repo,kept);return}
  fetch('https://api.github.com/repos/gyorgyreti/'+repo+'/releases?per_page=5').then(a=>a.ok?a.json():[]).then(list=>{
    for(const r of list){const f=!r.draft&&!r.prerelease&&r.assets.find(x=>FILE[sys].test(x.name));if(f){const now={url:f.browser_download_url,version:r.tag_name.replace(/^v/,''),at:Date.now()};take(repo,now);try{sessionStorage.setItem(key,JSON.stringify(now))}catch{}return offer()}}}).catch(()=>{})});
addEventListener('language',offer);

const TITLE={hu:document.title,en:document.querySelector('title').dataset.titleEn};
function lang(l){root.lang=l;document.title=TITLE[l];$('hu').setAttribute('aria-pressed',l==='hu');$('en').setAttribute('aria-pressed',l==='en');
  document.querySelectorAll('a[data-in]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',l);a.href=u});dispatchEvent(new Event('language'))}
const pick=l=>{lang(l);history.replaceState(null,'','?lang='+l+location.hash)};
$('hu').onclick=()=>pick('hu');$('en').onclick=()=>pick('en');
const q=new URLSearchParams(location.search).get('lang');lang(q==='hu'||q==='en'?q:(navigator.language||'').startsWith('hu')?'hu':'en');
