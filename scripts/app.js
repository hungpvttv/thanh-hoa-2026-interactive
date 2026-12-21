(function(){
'use strict';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress = document.getElementById('progress');
const nav = document.querySelector('.chapter-nav');
const navInner = document.querySelector('.nav-inner');

function updateProgress(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if(progress) progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
}
window.addEventListener('scroll', updateProgress, {passive:true});
window.addEventListener('resize', updateProgress);
updateProgress();

if(nav && navInner){
  const hint = document.createElement('div');
  hint.className = 'nav-hint';
  hint.textContent = '↔ Vuốt ngang để xem các mục';
  nav.appendChild(hint);
  navInner.tabIndex = 0;
  navInner.setAttribute('aria-label','Điều hướng ngang các phần nội dung');
  navInner.addEventListener('scroll',()=>hint.classList.toggle('is-hidden',navInner.scrollLeft > 12),{passive:true});
  navInner.addEventListener('wheel',e=>{
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
      navInner.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  },{passive:false});
}

const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-inner a')];
if('IntersectionObserver' in window){
  const navObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      links.forEach(link=>link.classList.toggle('active',link.hash === '#' + entry.target.id));
      const active = links.find(link=>link.hash === '#' + entry.target.id);
      if(active && window.innerWidth < 700) active.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest',inline:'center'});
    });
  },{rootMargin:'-25% 0px -65% 0px'});
  sections.forEach(section=>navObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.06});
  document.querySelectorAll('.number-card,.chart-panel,.metric-grid>div,.feature-number,.section-head,.interactive-callout').forEach(el=>{
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}

function addTopicIcons(){
  const icons=[
    ['Tăng trưởng','<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'],
    ['Nông, lâm nghiệp','<path d="M12 21V11"/><path d="M12 13C5 13 3 9 3 4c6 0 9 3 9 9Z"/><path d="M12 16c0-5 3-8 9-8 0 5-2 8-9 8Z"/>'],
    ['Công nghiệp','<path d="M3 21V9l6 4V9l6 4V5h6v16Z"/><path d="M7 17h2m4 0h2m4 0h1"/>'],
    ['Quy hoạch','<path d="M3 21V4l6-2 6 2 6-2v17l-6 2-6-2Z"/><path d="M9 2v17m6-15v17"/>'],
    ['Thương mại','<path d="M3 9h18l-2-6H5Z"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>'],
    ['Giao thông','<path d="M5 21 8 3h8l3 18"/><path d="M8 8h8M7 14h10M12 18v-2"/>'],
    ['Đô thị','<path d="M3 21V8l6-4v17m0-10h5v10m0-15 7 4v11"/><path d="M6 11h1m-1 4h1m10-1h1m-1 3h1"/>'],
    ['Khoa học','<path d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 15h8"/>'],
    ['Văn hóa','<path d="M4 19V5l8-3 8 3v14l-8 3Z"/><path d="M8 9h8m-8 4h8m-8 4h4"/>'],
    ['Giáo dục','<path d="m2 8 10-5 10 5-10 5Z"/><path d="M6 10v6c4 3 8 3 12 0v-6m4-2v7"/>'],
    ['Y tế','<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6.5-8 11-8 11Z"/><path d="M9 12h6m-3-3v6"/>'],
    ['Việc làm','<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3m-13 5h18m-11 0v2h4v-2"/>'],
    ['Vật liệu','<path d="m3 8 9-5 9 5-9 5Z"/><path d="M3 8v9l9 5 9-5V8m-9 5v9"/>'],
    ['Giải phóng mặt bằng','<path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M9 20v-6h6v6"/>'],
    ['Bảo vệ môi trường','<path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z"/><path d="M4 20c3-5 7-8 12-11"/>'],
    ['Kiện toàn bộ máy','<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 2-6 6-6s6 2 6 6m0-4c4-1 7 1 7 4"/>'],
    ['Cải cách hành chính','<path d="M4 4h16v16H4Z"/><path d="m8 9 2 2 5-5m-7 9h8"/>'],
    ['Thanh tra','<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6m-3-3h6"/>'],
    ['Quốc phòng','<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>'],
    ['An ninh','<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M9 12h6"/>'],
    ['Đối ngoại','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>'],
    ['nghị quyết','<path d="M6 3h12v18H6Z"/><path d="M9 8h6m-6 4h6m-6 4h4"/>']
  ];
  document.querySelectorAll('main section h3').forEach(heading=>{
    const match=icons.find(([key])=>heading.textContent.toLowerCase().includes(key.toLowerCase()));
    if(!match || heading.querySelector('.topic-icon')) return;
    heading.classList.add('topic-heading');
    const icon=document.createElement('span');
    icon.className='topic-icon';
    icon.setAttribute('aria-hidden','true');
    icon.innerHTML='<svg viewBox="0 0 24 24">'+match[1]+'</svg>';
    heading.prepend(icon);
  });
}
addTopicIcons();

/* Keep every paragraph visible. Do not collapse source content into hidden details. */
function parseVietnameseNumber(raw){
  let value=String(raw||'').replace(/[^\d.,-]/g,'');
  if(!value) return 0;
  if(value.includes(',') && value.includes('.')) value=value.replace(/\./g,'').replace(',','.');
  else if(value.includes(',')) value=value.replace(',','.');
  else if(/\.\d{3}$/.test(value)) value=value.replace(/\./g,'');
  const parsed=Number(value);
  return Number.isFinite(parsed)?parsed:0;
}
function chartColors(){
  return ['#A91F2B','#D65A4F','#F4C542','#9AA2AA','#7B6257','#C98B64'];
}
function makeChartPanel(panel){
  if(panel.dataset.chartReady==='true') return;
  const title=panel.querySelector('.panel-title span')?.textContent.trim()||'Dữ liệu';
  const unit=panel.querySelector('.panel-title small')?.textContent.trim()||'';
  const rows=[...panel.querySelectorAll('.bar-row')];
  const stacked=panel.querySelector('.stacked');
  const donut=panel.querySelector('.donut');
  const medals=panel.querySelector('.medals');
  const projectBars=panel.querySelector('.project-bars');
  if(!rows.length&&!stacked&&!donut&&!medals&&!projectBars) return;

  const host=document.createElement('div');
  host.className='echart';
  host.setAttribute('role','img');
  host.setAttribute('aria-label',title+' — biểu đồ dữ liệu');
  const anchor=rows[0]||stacked||donut?.parentElement||medals||projectBars;
  panel.insertBefore(host,anchor);
  let option={animation:!reduceMotion,animationDuration:700};
  let insightText='Biểu đồ tương tác: di chuột hoặc chạm vào dữ liệu để xem giá trị.';

  if(rows.length){
    const labels=rows.map(row=>row.querySelector('label')?.textContent.trim()||'');
    const valueLabels=rows.map(row=>row.querySelector('b')?.textContent.trim()||'');
    const values=valueLabels.map(parseVietnameseNumber);
    const isPercent=unit.includes('%')||valueLabels.every(v=>v.includes('%')||v.includes('↓'));
    option={
      ...option,
      grid:{left:10,right:72,top:22,bottom:16,containLabel:true},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#fffdf8',borderColor:'#d8cabb',textStyle:{color:'#342b28'},formatter:params=>'<b>'+params[0].name+'</b><br>'+params[0].marker+' '+valueLabels[params[0].dataIndex]+' '+unit},
      xAxis:{type:'value',min:0, max:isPercent?undefined:null,axisLabel:{color:'#71645d',fontSize:12},splitLine:{lineStyle:{color:'#e9e1d5'}}},
      yAxis:{type:'category',data:labels,inverse:true,axisTick:{show:false},axisLine:{show:false},axisLabel:{color:'#51423b',fontSize:13,width:210,overflow:'break'}},
      series:[{type:'bar',data:values,barMaxWidth:28,showBackground:true,backgroundStyle:{color:'#eee7dc',borderRadius:8},itemStyle:{borderRadius:[0,8,8,0],color:new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#A91F2B'},{offset:1,color:'#D65A4F'}])},label:{show:true,position:'right',formatter:p=>valueLabels[p.dataIndex],color:'#A91F2B',fontWeight:700,fontSize:13}}]
    };
    host.style.height=Math.max(280,labels.length*58+70)+'px';
    rows.forEach(row=>row.remove());
    insightText='Các giá trị được giữ nguyên theo cách ghi trong báo cáo nguồn.';
  }else if(stacked){
    const spans=[...stacked.querySelectorAll('span')];
    const vals=spans.map(span=>parseFloat(span.style.width)||0);
    const labels=['Đạt và vượt','Không đạt','Chưa đánh giá'];
    const values=vals.length===3?[36,12,2]:vals;
    option={...option,tooltip:{trigger:'item',formatter:p=>p.name+': '+p.value+' chỉ tiêu ('+p.percent+'%)'},legend:{bottom:0,textStyle:{fontSize:13,color:'#51423b'}},series:[{type:'pie',radius:['48%','76%'],center:['50%','43%'],avoidLabelOverlap:true,itemStyle:{borderColor:'#fffdf8',borderWidth:4},label:{show:true,formatter:'{b}\\n{c}',fontSize:14},data:labels.map((name,i)=>({name,value:values[i],itemStyle:{color:chartColors()[i]}}))}]};
    host.style.height='350px';
    stacked.remove();
  }else if(donut){
    const percent=parseFloat(donut.style.getPropertyValue('--percent'))||parseVietnameseNumber(donut.textContent)||0;
    option={...option,tooltip:{trigger:'item',formatter:p=>p.name+': '+p.value.toFixed(2).replace('.',',')+'%'},series:[{type:'pie',radius:['62%','82%'],center:['50%','48%'],label:{show:true,position:'center',formatter:percent.toFixed(2).replace('.',',')+'%',fontSize:25,fontWeight:700,color:'#A91F2B'},data:[{name:'Đã kết nối',value:percent,itemStyle:{color:'#A91F2B'}},{name:'Chưa kết nối',value:100-percent,itemStyle:{color:'#e8dfd2'}}]}]};
    host.style.height='300px';
    donut.parentElement.remove();
  }else if(projectBars){
    const items=[...projectBars.querySelectorAll(':scope > div')];
    const labels=items.map(item=>item.querySelector('span')?.textContent.trim()||'');
    const values=items.map(item=>parseFloat(item.querySelector('i')?.style.width)||0);
    option={...option,tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>p[0].name+': <b>'+p[0].value.toFixed(1)+'%</b> tổng số dự án'},grid:{left:10,right:65,top:20,bottom:15,containLabel:true},xAxis:{type:'value',max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:'#e9e1d5'}}},yAxis:{type:'category',data:labels,inverse:true,axisLabel:{fontSize:13,color:'#51423b',width:240,overflow:'break'},axisTick:{show:false},axisLine:{show:false}},series:[{type:'bar',data:values,barMaxWidth:28,showBackground:true,backgroundStyle:{color:'#eee7dc'},itemStyle:{color:'#A91F2B',borderRadius:[0,8,8,0]},label:{show:true,position:'right',formatter:p=>p.value.toFixed(1)+'%',color:'#A91F2B',fontWeight:700}}]};
    host.style.height=Math.max(270,items.length*62+55)+'px';
    projectBars.remove();
  }else if(medals){
    const items=[...medals.querySelectorAll(':scope > div')];
    const labels=items.map(item=>item.querySelector('span')?.textContent.trim()||'');
    const values=items.map(item=>parseVietnameseNumber(item.querySelector('b')?.textContent));
    option={...option,tooltip:{trigger:'axis',axisPointer:{type:'shadow'}},grid:{left:35,right:20,top:35,bottom:35},xAxis:{type:'category',data:labels,axisLabel:{fontSize:14,color:'#51423b'}},yAxis:{type:'value',splitLine:{lineStyle:{color:'#e9e1d5'}},axisLabel:{fontSize:12}},series:[{type:'bar',data:values,barWidth:'42%',itemStyle:{borderRadius:[8,8,0,0],color:'#A91F2B'},label:{show:true,position:'top',fontSize:16,fontWeight:700,color:'#A91F2B'}}]};
    host.style.height='320px';
    medals.remove();
  }
  const insight=document.createElement('p');
  insight.className='chart-footnote';
  insight.textContent=insightText;
  panel.appendChild(insight);
  const chart=echarts.init(host,null,{renderer:'canvas'});
  chart.setOption(option);
  window.addEventListener('resize',()=>chart.resize());
  panel.dataset.chartReady='true';
}

/* The project breakdown was outside a chart panel; promote it into the same chart system. */
document.querySelectorAll('.interactive-callout .project-bars').forEach(projectBars=>{
  if(projectBars.closest('.chart-panel')) return;
  const callout=projectBars.closest('.interactive-callout');
  if(!callout) return;
  const panel=document.createElement('div');
  panel.className='chart-panel';
  panel.innerHTML='<div class="panel-title"><span>CƠ CẤU XỬ LÝ 303 DỰ ÁN TỒN ĐỌNG</span><small>TỶ TRỌNG TRÊN TỔNG SỐ DỰ ÁN</small></div>';
  callout.insertBefore(panel,projectBars);
  panel.appendChild(projectBars);
});

function loadECharts(){
  if(window.echarts){
    document.querySelectorAll('.chart-panel').forEach(makeChartPanel);
    return;
  }
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js';
  script.onload=()=>document.querySelectorAll('.chart-panel').forEach(makeChartPanel);
  script.onerror=()=>{
    document.querySelectorAll('.chart-panel').forEach(panel=>{
      panel.classList.add('chart-fallback');
      const note=document.createElement('p');
      note.className='chart-footnote';
      note.textContent='Không tải được thư viện biểu đồ tương tác. Dữ liệu gốc vẫn được giữ nguyên bên dưới.';
      panel.appendChild(note);
    });
  };
  document.head.appendChild(script);
}
loadECharts();

})();