(function(){
const progress=document.getElementById('progress');
function updateProgress(){const d=document.documentElement;const max=d.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const sections=[...document.querySelectorAll('main section[id]')],links=[...document.querySelectorAll('.nav-inner a')];
const navObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}}),{rootMargin:'-25% 0px -65% 0px'});
sections.forEach(s=>navObs.observe(s));
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.number-card,.chart-panel,.metric-grid>div,.feature-number,.section-head').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
document.querySelectorAll('.project-bars div').forEach(el=>{el.tabIndex=0;el.title='Tỷ trọng trong tổng số 303 dự án';});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'})}));
})();