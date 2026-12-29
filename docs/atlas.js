'use strict';
const $=s=>document.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d');
const user='Deepanshusamota07', tau=2*Math.PI;
const notes={
 SysPulse:'Monitor Linux processes and restore verified snapshots.',
 RunGauge:'Benchmark a command’s runtime, CPU and peak memory.',
 LineGuard:'Find hidden whitespace and formatting defects.',
 SpaceLens:'Compare apparent file sizes with allocated disk space.',
 LinkAudit:'Locate dangling symlinks and resolution loops.',
 StreamStat:'Measure latency percentiles and spot slow requests.',
 'DualNode-Backup-Manager':'Manage backups between two nodes.',
 'Scientific-Calculator-Python-':'A Python scientific calculator with a web interface.',
 [user]:'My GitHub profile and the source of this constellation.'
};
const color=l=>({Shell:'#5ee9db',HTML:'#ffa479',Python:'#76b8ff',C:'#ffcf7e',JavaScript:'#c0a1ff'}[l]||'#e998dd');
let repos=[],selected=0,w,h,cx,cy,scale,angle=0,tilt=.72,zoom=1,phase=0,points=[],drag;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=$('select');
function choose(i){
 selected=(i+repos.length)%repos.length;
 menu.selectedIndex=selected;
 const [name,lang,n,desc]=repos[selected];
 $('#number').textContent='PLANET '+String(selected+1).padStart(2,'0')+' / '+repos.length;
 $('#meta').textContent='● '+(lang||'Other')+'   ·   '+n+' commits shown';
 $('#meta').style.color=color(lang);
 $('#description').textContent=notes[name]||desc||'Public GitHub repository';
 $('#openRepo').href='https://github.com/'+user+'/'+encodeURIComponent(name);
 draw();
}
const layout=["SysPulse","SpaceLens","DualNode-Backup-Manager","LineGuard","LinkAudit","RunGauge","StreamStat","Scientific-Calculator-Python-",user];
function order(r){const i=layout.indexOf(r[0]);return i<0?layout.length:i}
function populate(data,source){
 const old=repos[selected]?.[0]||'SysPulse';
 repos=data.slice().sort((a,b)=>order(a)-order(b)||a[0].localeCompare(b[0]));
 menu.replaceChildren(...repos.map(r=>new Option(r[0],r[0])));
 $('#count').textContent=repos.length+' planets · '+repos.reduce((s,r)=>s+r[2],0)+' commit stars';
 $('#status').textContent=source;
 $('#legend').replaceChildren(...Array.from(new Set(repos.map(r=>r[1])),l=>{
  const el=document.createElement('div');el.style.color=color(l);el.textContent='● '+(l||'Other');return el;
 }));
 choose(Math.max(0,repos.findIndex(r=>r[0]===old)));
}
const bg=document.createElement('canvas');
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;
 const d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
 const mobile=w<=760;
 cx=w*(mobile?.5:.64);cy=mobile?(h-120)/2:h*.49;
 scale=mobile?Math.min(w*.415,(h-415)*.55):Math.min((w-325)*.43,(h-175)*.59);
 bg.width=w;bg.height=h;
 const b=bg.getContext('2d');
 let seed=1997;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 b.fillStyle='#040613';b.fillRect(0,0,w,h);
 for(let i=0;i<150;i++){
  const x=rand()*w,y=h*.88-x*.44+(rand()-.5)*h*.46;
  const g=b.createRadialGradient(x,y,0,x,y,rand()*190+40);
  g.addColorStop(0,i%3?'#7237cc12':'#236ad41b');g.addColorStop(1,'#09163000');
  b.fillStyle=g;b.fillRect(x-240,y-240,480,480);
 }
 for(let i=0;i<w*h/420;i++){
  b.fillStyle='rgba(200,215,255,'+rand()*.65+')';b.fillRect(rand()*w,rand()*h,rand()*1.6,1.3);
 }
 if(repos.length)draw();
}
function circle(x,y,r,fill,stroke){
 ctx.beginPath();ctx.arc(x,y,r,0,tau);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
}
function orb(x,y,r,c,sun){
 const glow=ctx.createRadialGradient(x,y,r*.7,x,y,r*4);
 glow.addColorStop(0,c+'66');glow.addColorStop(1,c+'00');circle(x,y,r*4,glow);
 const g=ctx.createRadialGradient(x-r*.37,y-r*.4,0,x,y,r*1.1);
 g.addColorStop(0,'#fff');g.addColorStop(.38,c);g.addColorStop(.91,sun?'#ff8648':'#09102a');g.addColorStop(1,c);
 circle(x,y,r,g,c+'99');
}
function draw(){
 ctx.drawImage(bg,0,0,w,h);
 const size=scale*zoom,small=w<=760;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(-.21);
 const project=(r,t)=>[r*Math.cos(t),r*Math.sin(t)*tilt];
 points=repos.map(([name,lang,n],i)=>{
  const radius=size*(.34+.66*((i+3)%repos.length)/Math.max(1,repos.length-1));
  const t=angle+phase*(1.4-radius/size*.75)+i*tau/repos.length-.35;
  const depth=radius*Math.sin(t)*Math.sqrt(1-tilt*tilt);
  const perspective=1/(1-depth/(size*5));
  const [x,y]=project(radius*perspective,t);
  ctx.beginPath();for(let k=0;k<=120;k++){const a=tau*k/120; const d=radius*Math.sin(a)*Math.sqrt(1-tilt*tilt);ctx.lineTo(...project(radius/(1-d/(size*5)),a))}
  ctx.strokeStyle=i===selected?'#a6bdf597':'#b8bcff32';ctx.stroke();
  return {i,name,n,c:color(lang),x:cx+x*Math.cos(.21)+y*Math.sin(.21),y:cy+y*Math.cos(.21)-x*Math.sin(.21),r:(small?6:10)*(1+Math.sqrt(n)/3)*perspective*Math.sqrt(zoom)};
 });
 ctx.restore();
 orb(cx,cy,Math.min(32,size*.115),'#ffcf78',true);
 points.sort((a,b)=>(a.i===selected)-(b.i===selected)||a.y-b.y);
 const labels=[];
 for(const {x,y,r,c,i,n,name} of points){
  const active=i===selected;
  orb(x,y,r,c,false);
  if(active)circle(x,y,r+5,null,'#fff');
  let previous;
  for(let j=0;j<n;j++){
   const a=tau*j/n+phase*2+i, distance=r+10+5*Math.sin(j*17+i);
   const X=x+Math.cos(a)*distance,Y=y+Math.sin(a)*distance;
   if(previous){ctx.beginPath();ctx.moveTo(...previous);ctx.lineTo(X,Y);ctx.strokeStyle=c+'60';ctx.stroke()}
   circle(X,Y,active?2:1.45,'#fff');previous=[X,Y];
  }
  if(!small||active)labels.unshift({x,y:y+r+29,name,active});
 }
 const taken=[];
 for(const {x,y,name,active} of labels){
  const label=name.replace('Scientific-Calculator-Python-','Calculator').replace('DualNode-Backup-Manager','DualNode').replace(user,'Profile');
  ctx.font=(active?'bold ':'')+'13px system-ui';ctx.textAlign='center';
  const len=ctx.measureText(label).width+16;
  if(!active&&(taken.some(p=>Math.abs(p.x-x)<(p.len+len)/2&&Math.abs(p.y-y)<23)||points.some(p=>Math.abs(p.x-x)<len/2+p.r&&Math.abs(p.y-y)<p.r+11)))continue;
  taken.push({x,y,len});ctx.fillStyle=active?'#e1d9ff':'#080c20dc';
  ctx.beginPath();ctx.roundRect(x-len/2,y-15,len,22,6);ctx.fill();
  ctx.fillStyle=active?'#17102c':'#e3eaff';ctx.fillText(label,x,y);
 }
}
function motion(){ $('#motion').textContent=paused?'Play':'Pause' }
$('#motion').onclick=()=>{paused=!paused;motion()};
$('#guide').onclick=()=>$('dialog').showModal();
$('#closeHelp').onclick=()=>$('dialog').close();
menu.onchange=()=>choose(menu.selectedIndex);
$('#prev').onclick=()=>choose(selected-1);
$('#next').onclick=()=>choose(selected+1);
onkeydown=e=>{if(e.target===menu||$('dialog').open)return;
 if(e.key==='ArrowLeft')choose(selected-1);
 if(e.key==='ArrowRight')choose(selected+1)};
function magnify(f){zoom=Math.min(2.5,Math.max(.55,zoom*f));draw()}
$('#plus').onclick=()=>magnify(1.18);$('#minus').onclick=()=>magnify(1/1.18);
$('#reset').onclick=()=>{angle=phase=0;zoom=1;tilt=.72;draw()};
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.001))};
function hit(e){return points.slice().reverse().find(p=>Math.hypot(p.x-e.offsetX,p.y-e.offsetY)<Math.max(17,p.r+6))}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt,hit(e)]};
canvas.onpointermove=e=>{
 if(!drag){canvas.style.cursor=hit(e)?'pointer':'grab';return}
 angle=drag[2]+(e.clientX-drag[0])*.007;
 tilt=Math.max(.18,Math.min(1,drag[3]+(e.clientY-drag[1])*.004));draw()
};
canvas.onpointerup=e=>{if(drag?.[4]&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<7)choose(drag[4].i);drag=null};
canvas.onpointercancel=()=>drag=null;
onresize=resize;resize();motion();populate(snapshot,'Saved public GitHub snapshot');
let last=0;
function frame(now){
 if(now-last>32){
  if(!paused&&!drag&&!$('dialog').open){phase+=Math.min(60,now-last)*.000068;draw()}
  last=now;
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Query public endpoints only. Keep the last complete snapshot on API failures.
async function refresh(){
 const key='deepverse-v1';
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved?.rows?.length){
   populate(saved.rows,'Cached · '+new Date(saved.time).toLocaleString());
   if(Date.now()-saved.time<3600000)return;
  }
 }catch{}
 async function get(path){
  const res=await fetch('https://api.github.com/'+path,{signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw Error(res.status);
  return res.json();
 }
 try{
  const list=await get('users/'+user+'/repos?per_page=100&sort=pushed');
  const rows=[];
  for(const repo of list){
   const prev=repos.find(r=>r[0]===repo.name&&r[4]===repo.pushed_at);
   let n=prev?.[2];
   if(n===undefined){
    try{n=(await get('repos/'+user+'/'+repo.name+'/commits?per_page=100')).length}
    catch(e){if(e.message==='409')n=0;else throw e}
   }
   rows.push([repo.name,repo.language,n,repo.description,repo.pushed_at]);
  }
  if(!rows.length)return;
  populate(rows,'GitHub · refreshed '+new Date().toLocaleString());
  localStorage.setItem(key,JSON.stringify({time:Date.now(),rows}));
 }catch{ $('#status').textContent+=' · Live refresh unavailable' }
}
refresh();
