(function(){
const cssLink=document.createElement('link');cssLink.rel='stylesheet';cssLink.href='styles/interactive.css';document.head.appendChild(cssLink);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=document.getElementById('progress');
function updateProgress(){const d=document.documentElement;const max=d.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const sections=[...document.querySelectorAll('main section[id]')],links=[...document.querySelectorAll('.nav-inner a')];
if('IntersectionObserver'in window){
 const navObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-25% 0px -65% 0px'});
 sections.forEach(s=>navObs.observe(s));
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.06});
 document.querySelectorAll('.number-card,.chart-panel,.metric-grid>div,.feature-number,.section-head,.interactive-callout').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
}
function makeCompact(){
 document.querySelectorAll('main section h3').forEach(h=>{
  const nodes=[];let n=h.nextElementSibling;
  while(n&&n.tagName!=='H3'&&!n.classList.contains('section-head')){if(n.tagName==='P')nodes.push(n);n=n.nextElementSibling}
  if(nodes.length<2)return;
  const extra=nodes.slice(1);const parent=extra[0].parentNode;const details=document.createElement('details');details.className='compact-more';
  const summary=document.createElement('summary');summary.textContent='Xem thêm số liệu và thông tin chi tiết';
  const body=document.createElement('div');body.className='more-content';details.append(summary,body);parent.insertBefore(details,extra[0]);
  extra.forEach(p=>body.appendChild(p));details.addEventListener('toggle',()=>{summary.textContent=details.open?'Thu gọn thông tin chi tiết':'Xem thêm số liệu và thông tin chi tiết'});
 });
}
makeCompact();
document.querySelectorAll('.chart-panel').forEach((panel,index)=>{
 const rows=[...panel.querySelectorAll('.bar-row')],stack=[...panel.querySelectorAll('.stacked span')];
 if(!rows.length&&!stack.length)return;
 const insight=document.createElement('div');insight.className='chart-insight';insight.setAttribute('aria-live','polite');insight.innerHTML='<strong>Khám phá số liệu:</strong> Chạm hoặc nhấn vào từng thanh dữ liệu để xem thông tin.';
 panel.appendChild(insight);
 rows.forEach(row=>{
  row.classList.add('chart-row-interactive');row.tabIndex=0;row.setAttribute('role','button');
  const activate=()=>{rows.forEach(r=>r.classList.remove('is-selected'));row.classList.add('is-selected');const label=row.querySelector('label')?.textContent||'Chỉ số';const value=row.querySelector('b')?.textContent||'';insight.innerHTML='<strong>'+label+':</strong> '+value+'. Thanh dữ liệu được làm nổi bật để tiện đối chiếu.'};
  row.addEventListener('click',activate);row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
 });
 stack.forEach((seg,i)=>{seg.tabIndex=0;seg.setAttribute('role','button');seg.setAttribute('aria-label',['Đạt và vượt kế hoạch','Không đạt kế hoạch','Chưa có cơ sở đánh giá'][i]||'Nhóm dữ liệu');const activate=()=>{stack.forEach(s=>s.style.filter='');seg.style.filter='brightness(1.2)';insight.innerHTML='<strong>'+seg.getAttribute('aria-label')+':</strong> '+Math.round(parseFloat(seg.style.width||getComputedStyle(seg).width)/panel.querySelector('.stacked').clientWidth*100)+'% tổng số chỉ tiêu.'};seg.addEventListener('click',activate);seg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}})});
});
document.querySelectorAll('.project-bars div').forEach(el=>{el.tabIndex=0;el.setAttribute('role','button');const activate=()=>{el.parentElement.querySelectorAll('div').forEach(x=>x.classList.remove('is-selected'));el.classList.add('is-selected')};el.addEventListener('click',activate);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}})});
document.querySelectorAll('.donut,.medals div').forEach((item,i)=>{
 item.tabIndex=0;item.setAttribute('role','button');
 const activate=()=>{const panel=item.closest('.chart-panel');if(panel){let box=panel.querySelector('.chart-insight');if(!box){box=document.createElement('div');box.className='chart-insight';box.setAttribute('aria-live','polite');panel.appendChild(box)}panel.querySelectorAll('.donut,.medals div').forEach(x=>x.classList.remove('is-selected'));item.classList.add('is-selected');const label=item.querySelector('span')?.textContent||'Tỷ lệ hiển thị';const value=item.querySelector('strong,b')?.textContent||item.textContent.trim();box.innerHTML='<strong>'+label+':</strong> '+value+'. Chạm vào thành phần khác để so sánh.'}};
 item.addEventListener('click',activate);item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
});
document.querySelectorAll('.metric-grid>div').forEach(el=>{el.tabIndex=0;el.setAttribute('role','button');el.addEventListener('click',()=>{el.classList.toggle('is-selected');el.style.background=el.classList.contains('is-selected')?'#fff5d9':''})});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest'})}));
})();