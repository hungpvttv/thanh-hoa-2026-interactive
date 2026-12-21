(function(){
const cssLink=document.createElement('link');cssLink.rel='stylesheet';cssLink.href='styles/interactive.css';document.head.appendChild(cssLink);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=document.getElementById('progress');
function updateProgress(){const d=document.documentElement,max=d.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const nav=document.querySelector('.chapter-nav'),navInner=document.querySelector('.nav-inner');
if(nav&&navInner){
 const hint=document.createElement('div');hint.className='nav-hint';hint.innerHTML='<span>☟</span> Vuốt ngang để xem các mục <b aria-hidden="true">→</b>';nav.appendChild(hint);
 navInner.setAttribute('tabindex','0');navInner.setAttribute('aria-label','Điều hướng ngang các phần nội dung');
 navInner.addEventListener('scroll',()=>hint.classList.toggle('is-hidden',navInner.scrollLeft>12),{passive:true});
 navInner.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){navInner.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
 const activeLink=()=>navInner.querySelector('a.active')?.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest',inline:'center'});
}
const nav=document.querySelector('.chapter-nav'),navInner=document.querySelector('.nav-inner');
if(nav&&navInner){const hint=document.createElement('div');hint.className='nav-hint';hint.innerHTML='<span>↔</span> Vuốt ngang để xem các mục';nav.appendChild(hint);navInner.setAttribute('tabindex','0');navInner.addEventListener('scroll',()=>hint.classList.toggle('is-hidden',navInner.scrollLeft>12),{passive:true});navInner.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){navInner.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})}
const sections=[...document.querySelectorAll('main section[id]')],links=[...document.querySelectorAll('.nav-inner a')];
if('IntersectionObserver'in window){
 const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));const active=links.find(a=>a.hash==='#'+e.target.id);if(active&&innerWidth<700)active.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest',inline:'center'})}}),{rootMargin:'-25% 0px -65% 0px'});sections.forEach(s=>navObs.observe(s));
 const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.06});
 document.querySelectorAll('.number-card,.chart-panel,.metric-grid>div,.feature-number,.section-head,.interactive-callout').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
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
  ['Hạ tầng thương mại','<path d="M3 9h18l-2-6H5Z"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>'],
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
 document.querySelectorAll('main section h3').forEach(h=>{const key=icons.find(([k])=>h.textContent.toLowerCase().includes(k.toLowerCase()));if(!key||h.querySelector('.topic-icon'))return;h.classList.add('topic-heading');const icon=document.createElement('span');icon.className='topic-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24">'+key[1]+'</svg>';h.prepend(icon)});
}
addTopicIcons();
function compactText(){
 document.querySelectorAll('main section h3').forEach(h=>{
  const nodes=[];let n=h.nextElementSibling;while(n&&n.tagName!=='H3'&&!n.classList.contains('section-head')){if(n.tagName==='P')nodes.push(n);n=n.nextElementSibling}
  if(nodes.length<2)return;
  const parent=nodes[1].parentNode,extra=nodes.slice(1),d=document.createElement('details');d.className='compact-more';
  const s=document.createElement('summary');s.textContent='Xem thêm số liệu và thông tin chi tiết';
  const body=document.createElement('div');body.className='more-content';d.append(s,body);parent.insertBefore(d,extra[0]);extra.forEach(p=>body.appendChild(p));
  d.addEventListener('toggle',()=>{s.textContent=d.open?'Thu gọn thông tin chi tiết':'Xem thêm số liệu và thông tin chi tiết'});
 });
}
compactText();
function loadECharts(done){
 if(window.echarts){done();return}
 const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js';script.onload=done;script.onerror=()=>document.querySelectorAll('.chart-panel').forEach(p=>p.classList.add('chart-fallback'));document.head.appendChild(script);
}
function makeChartPanel(panel){
 const title=panel.querySelector('.panel-title span')?.textContent||'Dữ liệu';
 const unit=panel.querySelector('.panel-title small')?.textContent||'';
 const rows=[...panel.querySelectorAll('.bar-row')];
 const stacked=panel.querySelector('.stacked');
 const donut=panel.querySelector('.donut');
 const medals=panel.querySelector('.medals');const projectBars=panel.querySelector('.project-bars');
 const projectBars=panel.querySelector('.project-bars');
 if(!rows.length&&!stacked&&!donut&&!medals&&!projectBars)return;
 const host=document.createElement('div');host.className='echart';host.setAttribute('role','img');host.setAttribute('aria-label',title+' — biểu đồ tương tác');
 const insight=document.createElement('div');insight.className='chart-insight';insight.setAttribute('aria-live','polite');insight.innerHTML='<strong>'+title+':</strong> Di chuột hoặc chạm vào dữ liệu để xem chi tiết.';
 panel.insertBefore(host,rows[0]||stacked||donut||medals||projectBars);
 let option;
 if(rows.length){
  const labels=rows.map(r=>r.querySelector('label')?.textContent.trim()||'');
  const values=rows.map(r=>{const t=r.querySelector('.bar-row b')?.textContent||'';return parseFloat(t.replace(/[^0-9,.-]/g,'').replace(',','.'))||0});
  const valueLabels=rows.map(r=>r.querySelector('b')?.textContent||'');
  option={animation:!reduceMotion,animationDuration:900,grid:{left:8,right:60,top:22,bottom:12,containLabel:true},tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#fffdf8',borderColor:'#d8cabb',textStyle:{color:'#342b28'},formatter:p=>'<b>'+p[0].name+'</b><br>'+p[0].marker+' '+valueLabels[p[0].dataIndex]+' '+unit},xAxis:{type:'value',axisLabel:{color:'#71645d',fontSize:12},splitLine:{lineStyle:{color:'#e9e1d5'}}},yAxis:{type:'category',data:labels,inverse:true,axisTick:{show:false},axisLine:{show:false},axisLabel:{color:'#51423b',fontSize:13,width:180,overflow:'break'}},series:[{type:'bar',data:values,barMaxWidth:26,showBackground:true,backgroundStyle:{color:'#eee7dc',borderRadius:8},itemStyle:{borderRadius:[0,8,8,0],color:new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#A91F2B'},{offset:1,color:'#D65A4F'}])},label:{show:true,position:'right',formatter:p=>valueLabels[p.dataIndex],color:'#A91F2B',fontWeight:700,fontSize:13}}]};
  host.style.height=Math.max(280,rows.length*58+70)+'px';
  rows.forEach(r=>r.remove());
 }else if(stacked){
  const spans=[...stacked.querySelectorAll('span')],labels=['Đạt và vượt','Không đạt','Chưa đánh giá'],vals=[36,12,2];
  option={tooltip:{trigger:'item',formatter:p=>p.name+': '+p.value+' chỉ tiêu ('+p.percent+'%)'},legend:{bottom:0,textStyle:{fontSize:13,color:'#51423b'}},series:[{type:'pie',radius:['48%','76%'],center:['50%','43%'],avoidLabelOverlap:true,itemStyle:{borderColor:'#fffdf8',borderWidth:4},label:{show:true,formatter:'{b}\n{c}',fontSize:14},data:labels.map((name,i)=>({name,value:vals[i],itemStyle:{color:['#A91F2B','#F4C542','#9AA2AA'][i]}}))}]};
  stacked.remove();
 }else if(donut){
  const percent=parseFloat(donut.style.getPropertyValue('--percent'))||40.27;
  option={tooltip:{trigger:'item',formatter:p=>p.name+': '+p.value+'%'},series:[{type:'pie',radius:['62%','82%'],center:['50%','48%'],label:{show:true,position:'center',formatter:percent.toFixed(2).replace('.',',')+'%',fontSize:25,fontWeight:700,color:'#A91F2B'},data:[{name:'Đã kết nối',value:percent,itemStyle:{color:'#A91F2B'}},{name:'Chưa kết nối',value:100-percent,itemStyle:{color:'#e8dfd2'}}]}]};
  donut.remove();
 }else if(projectBars){
  const items=[...projectBars.querySelectorAll('div')],labels=items.map(x=>x.querySelector('span')?.textContent||''),values=items.map(x=>parseFloat(x.querySelector('i')?.style.width)||0);
  option={tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>p[0].name+': <b>'+p[0].value.toFixed(1)+'%</b> tổng số dự án'},grid:{left:8,right:55,top:20,bottom:10,containLabel:true},xAxis:{type:'value',max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:'#e9e1d5'}}},yAxis:{type:'category',data:labels,inverse:true,axisLabel:{fontSize:13,color:'#51423b',width:230,overflow:'break'},axisTick:{show:false},axisLine:{show:false}},series:[{type:'bar',data:values,barMaxWidth:26,showBackground:true,backgroundStyle:{color:'#eee7dc'},itemStyle:{color:'#A91F2B',borderRadius:[0,8,8,0]},label:{show:true,position:'right',formatter:'{c}%',color:'#A91F2B',fontWeight:700}}]};
  host.style.height=Math.max(270,items.length*65+50)+'px';projectBars.remove();
 }else if(projectBars){const items=[...projectBars.querySelectorAll('div')],labels=items.map(x=>x.querySelector('span')?.textContent||''),values=items.map(x=>parseFloat(x.querySelector('i')?.style.width)||0);option={tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>p[0].name+': <b>'+p[0].value.toFixed(1)+'%</b> tổng số dự án'},grid:{left:8,right:55,top:20,bottom:10,containLabel:true},xAxis:{type:'value',max:100,axisLabel:{formatter:'{value}%'},splitLine:{lineStyle:{color:'#e9e1d5'}}},yAxis:{type:'category',data:labels,inverse:true,axisLabel:{fontSize:13,color:'#51423b',width:230,overflow:'break'},axisTick:{show:false},axisLine:{show:false}},series:[{type:'bar',data:values,barMaxWidth:26,showBackground:true,backgroundStyle:{color:'#eee7dc'},itemStyle:{color:'#A91F2B',borderRadius:[0,8,8,0]},label:{show:true,position:'right',formatter:'{c}%',color:'#A91F2B',fontWeight:700}}]};host.style.height=Math.max(270,items.length*65+50)+'px';projectBars.remove()}else if(medals){
  const items=[...medals.querySelectorAll('div')],labels=items.map(x=>x.querySelector('span')?.textContent||''),vals=items.map(x=>parseFloat(x.querySelector('b')?.textContent)||0);
  option={tooltip:{trigger:'axis',axisPointer:{type:'shadow'}},grid:{left:35,right:20,top:30,bottom:35},xAxis:{type:'category',data:labels,axisLabel:{fontSize:14,color:'#51423b'}},yAxis:{type:'value',splitLine:{lineStyle:{color:'#e9e1d5'}},axisLabel:{fontSize:12}},series:[{type:'bar',data:vals,barWidth:'42%',itemStyle:{borderRadius:[8,8,0,0],color:'#A91F2B'},label:{show:true,position:'top',fontSize:16,fontWeight:700,color:'#A91F2B'}}]};
  medals.remove();
 }
 const chart=echarts.init(host,null,{renderer:'canvas'});chart.setOption(option);const resize=()=>chart.resize();addEventListener('resize',resize);
 chart.on('mouseover',p=>{insight.innerHTML='<strong>'+p.name+':</strong> '+(p.value??'')+(unit?' '+unit:'')+'. Di chuột hoặc chạm để xem từng giá trị.'});
 panel.appendChild(insight);
}
function addSectionCharts(){
 const extra={
  'nghi-quyet':{title:'TIẾN ĐỘ THỰC HIỆN CÁC NGHỊ QUYẾT',unit:'%',labels:['Nhiệm vụ Trung ương','Nhiệm vụ của tỉnh','Chỉ tiêu'],values:[59.5,67.8,11.5]},
  'nghi-quyet':{title:'TIẾN ĐỘ THỰC HIỆN CÁC NGHỊ QUYẾT',unit:'%',labels:['Nhiệm vụ Trung ương','Nhiệm vụ của tỉnh','Chỉ tiêu'],values:[59.5,67.8,11.5]},
  'tang-truong':{title:'MỨC TĂNG CỦA CÁC NGÀNH KINH TẾ',unit:'%',labels:['Công nghiệp','Xây dựng','Công nghiệp - xây dựng','Dịch vụ','Nông, lâm nghiệp và thủy sản','Thuế sản phẩm'],values:[13.97,9.86,12.89,9.07,4,7.41]},
  'ha-tang':{title:'CƠ CẤU CÔNG SUẤT CÁC NHÀ MÁY ĐIỆN',unit:'MW',labels:['Nhiệt điện Nghi Sơn 1 và 2','Thủy điện','Sinh khối','Điện mặt trời'],values:[1800,610.66,47.7,30]},
  'con-nguoi':{title:'GIÁO DỤC VÀ CHĂM SÓC SỨC KHỎE',unit:'%',labels:['Học sinh giỏi quốc gia đạt giải','Tốt nghiệp THPT','Người dân được khám sức khỏe','Sử dụng hồ sơ sức khỏe VNeID'],values:[85.6,99.36,95,44]},
  'dat-dai':{title:'KẾT QUẢ QUẢN LÝ ĐẤT ĐAI VÀ MÔI TRƯỜNG',unit:'%',labels:['Giải phóng mặt bằng','Đồng bộ dữ liệu đất đai','Thu gom, xử lý rác sinh hoạt','Xử lý chất thải nguy hại'],values:[98.16,39.2,93.7,86]},
  'chinh-quyen':{title:'CÁC CHỈ SỐ CẢI CÁCH VÀ VẬN HÀNH',unit:'%',labels:['Cử tri tham gia bầu cử','Cơ sở nhà đất đã xử lý','Giảm thời gian TTHC đất đai','Giảm chi phí tuân thủ'],values:[99.94,99.17,56.1,58.7]},
  'phap-luat':{title:'KẾT QUẢ XỬ LÝ VÀ THU HỒI',unit:'%',labels:['Thu hồi sau thanh tra','Văn bản cần xử lý đã hoàn thành'],values:[92.3,77.4]},
  'anninh':{title:'CHỈ SỐ AN NINH, TRẬT TỰ',unit:'%',labels:['Xã, phường đạt chuẩn an toàn ANTT','Xã, phường không ma túy'],values:[92,42]}
 };
 Object.entries(extra).forEach(([id,d])=>{
  const section=document.getElementById(id);if(!section||section.querySelector('.chart-panel[data-auto-chart]'))return;
  const panel=document.createElement('div');panel.className='chart-panel';panel.dataset.autoChart='true';
  panel.innerHTML='<div class="panel-title"><span>'+d.title+'</span><small>ĐƠN VỊ: '+d.unit+'</small></div>';
  const host=document.createElement('div');host.className='echart';panel.appendChild(host);
  const target=section.querySelector('.wrap');const heading=section.querySelector('.section-head');heading.after(panel);
  const chart=echarts.init(host);chart.setOption({tooltip:{trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>p[0].name+': <b>'+p[0].value.toLocaleString('vi-VN')+d.unit+'</b>'},grid:{left:12,right:55,top:20,bottom:15,containLabel:true},xAxis:{type:'value',axisLabel:{fontSize:12},splitLine:{lineStyle:{color:'#e9e1d5'}}},yAxis:{type:'category',inverse:true,data:d.labels,axisTick:{show:false},axisLine:{show:false},axisLabel:{fontSize:13,color:'#51423b',width:230,overflow:'break'}},series:[{type:'bar',data:d.values,barMaxWidth:27,showBackground:true,backgroundStyle:{color:'#eee7dc',borderRadius:8},itemStyle:{borderRadius:[0,8,8,0],color:'#A91F2B'},label:{show:true,position:'right',formatter:p=>p.value.toLocaleString('vi-VN')+d.unit,fontWeight:700,color:'#A91F2B',fontSize:13}}]});addEventListener('resize',()=>chart.resize());
 });
}
loadECharts(()=>{document.querySelectorAll('.chart-panel').forEach(makeChartPanel);addSectionCharts()});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest'})}));
})();