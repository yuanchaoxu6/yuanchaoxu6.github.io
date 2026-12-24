'use strict';
const el = id => document.getElementById(id);
const menu = el('menubtn'), nav=el('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && nav.classList.contains('open')) { toggleMenu(false);menu.focus() }
});
window.matchMedia('(max-width: 900px)').addEventListener('change',()=>toggleMenu(false));
if (el('q')) {
 const fields=['q','topic','year'];
 const query=new URLSearchParams(location.search);
 const byType=document.body.hasAttribute('data-by-type');
 const workshops=el('workshops');
 const workshopLink=el('workshop-link');
 const years=[...document.querySelectorAll('.pubyear')];
 for (const name of fields) {
   const f=el(name);
   f.value=query.get(name)||'';
   if (f instanceof HTMLSelectElement && f.selectedIndex<0)f.value='';
   f.addEventListener(name==='q'?'input':'change',()=>filter(true));
 }
 function reset() {
  fields.forEach(f=>el(f).value='');
  filter(true);
 }
 function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-–—_]/g,' ');
 }
 function filter(change) {
  let count=0,other=0;
  const terms=normalize(el('q').value).split(/\s+/).filter(Boolean);
  const year=el('year').value,topic=el('topic').value;
  years.forEach(section=>{
   let matches=0;
   section.querySelectorAll('.paper').forEach(p=>{
    const fields=normalize(p.dataset.fields+' '+(p.querySelector('.venue-full')?.textContent||''));
    const show=(!year||(p.dataset.year||section.dataset.year)===year) &&
     (!topic||p.dataset.topic.split('|').includes(topic)) && terms.every(t=>fields.includes(t));
    p.hidden=!show;if(show)matches++;
   });
   section.querySelectorAll('.conference-year').forEach(group=>{
     group.hidden=!group.querySelector('.paper:not([hidden])');
   });
   section.hidden=matches===0;count+=matches;
   if(section===workshops)other=matches;
   if(byType) {
     const link=el('jump-'+section.id);
     link.hidden=matches===0;
     link.querySelector('span').textContent='('+matches+')';
   }
  });
  if(workshopLink){
   const regular=count-other;
   workshopLink.hidden=other===0;
   workshopLink.textContent='Workshops & abstracts ('+other+')';
   el('count').hidden=regular===0 && other>0;
   el('count').textContent=regular+(regular===1?' conference or journal paper':' conference & journal papers');
  } else {
   el('count').textContent=count+(count===1?' entry':' entries');
  }
  el('reset').hidden=!(terms.length||topic||year);
  document.querySelector('.empty').hidden=count!==0;
  if(change) {
   const u=new URL(location.href);
   u.search=''; u.hash='';
   fields.forEach(f=>{const v=el(f).value.trim();if(v)u.searchParams.set(f,v)});
   history.replaceState(null,'',u);
  }
 }
 el('reset').onclick=el('showall').onclick=()=>{reset();el('q').focus()};
 filter(false);
}

// Open the news archive when linked directly, without changing the default home view.
const pastNews = el('news-archive');
if (pastNews) {
  function showArchive() {
    if (location.hash === '#news-archive') {
      pastNews.open = true;
      pastNews.scrollIntoView({block:'start'});
    }
  }
  showArchive();
  window.addEventListener('hashchange',showArchive);
}
