const button=document.querySelector('.menu-button');
const nav=document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');button.setAttribute('aria-expanded','false')}
button.addEventListener('click',()=>{const state=button.getAttribute('aria-expanded')==='true';if(state)closeMenu();else{nav.classList.add('open');button.setAttribute('aria-expanded','true')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.getElementById('year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-25% 0px -60% 0px'});sections.forEach(s=>observer.observe(s))}
