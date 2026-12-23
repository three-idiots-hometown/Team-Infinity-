const A=window.ASSETS||{};
document.querySelectorAll('[data-asset]').forEach(el=>{el.src=A[el.dataset.asset]||''});
const players=[
{name:"INF.MIKEY",role:"SNIPER • CAPTAIN",img:"mikey",kills:62,share:21.5,badge:"CAPTAIN",bio:"The captain and sniper of the championship squad. Mikey's long-range calls and calm leadership steered Infinity from Bangladesh champions to the Bangkok world stage."},
{name:"INF.ROMAN",role:"RUSHER",img:"roman",kills:95,share:32.9,badge:"TOP FRAGGER",bio:"Infinity's spearhead. Roman topped the team's Global Finals kill chart with 95 eliminations — nearly one in every three team kills had his name on it."},
{name:"INF.OVI",role:"RUSHER",img:"ovi",kills:84,share:29.1,badge:"CHAMPION ROSTER",bio:"The fearless second rusher of the title run, second on the team's Global Finals kill chart with 84 eliminations. December 2026 reports linked him with a departure — check the official page for confirmed news."},
{name:"INF.RUSTY",role:"BOMBER",img:"rusty",kills:46,share:15.9,badge:"CHAMPION ROSTER",bio:"The bomber who breaks formations. Rusty's utility and entry damage opened the fights that Roman and Ovi finished during the championship run."},
{name:"INF.MATRIX",role:"SUPPORT",img:"matrix",kills:2,share:0.7,badge:"CHAMPION ROSTER",bio:"The silent backbone. Matrix's support play — revives, cover, rotations — kept the fraggers alive through the Bangladesh title and the Bangkok campaign."}];
const MD=window.INF_MATCHES||{updated:'',sources:[],matches:[]};
const matches=MD.matches;
function matchCard(m){
 const stream=m.stream?`<a class="btn mbtn" href="${m.stream}" target="_blank" rel="noopener">${m.type==='live'?'Watch Live':'Watch Stream'}</a>`:`<span class="btn mbtn disabled" aria-disabled="true">Stream TBA</span>`;
 const result=m.result?`<a class="btn ghost mbtn" href="${m.result}" target="_blank" rel="noopener">Result</a>`:`<span class="btn ghost mbtn disabled" aria-disabled="true">Result Pending</span>`;
 const cal=m.type==='upcoming'?`<button class="btn ghost mbtn" onclick="addToCalendar('${m.id}')">Add Reminder</button>`:'';
 return `<article class="card match"><span class="pill ${m.type==='upcoming'?'gold':m.type==='live'?'live':''}">${m.type==='live'?'LIVE NOW':m.tag}</span> <span class="pill grey">${(m.category||'official').toUpperCase()}</span><p class="when" style="margin-top:12px">${m.when}</p><h3>${m.title}</h3><p class="org">${m.org||''}</p><div class="score">${m.score}</div><p>${m.body}</p><div class="mbtns">${stream}${result}${cal}</div><p class="source" style="margin-top:14px">Source: <a href="${m.src}" target="_blank" rel="noopener">${m.srcName}</a></p></article>`}
window.addToCalendar=id=>{const m=matches.find(x=>x.id===id);if(!m)return;const d=m.date.replace(/-/g,'');const ics=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','UID:'+m.id+'@team-infinity','DTSTART;VALUE=DATE:'+d,'SUMMARY:Team Infinity — '+m.title,'DESCRIPTION:'+m.body+' Stream: '+(m.stream||'TBA'),'END:VEVENT','END:VCALENDAR'].join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='team-infinity-'+m.id+'.ics';a.click();toast('Reminder downloaded')};
const mp=document.getElementById('matchPreview');if(mp)mp.innerHTML=[matches.find(m=>m.type==='upcoming')||matches[0],matches.find(m=>m.type==='result')].filter(Boolean).map(matchCard).join('');
const ml=document.getElementById('matchList');
let mFilter='all',mQuery='';
function renderMatches(){if(!ml)return;const list=matches.filter(m=>(mFilter==='all'||m.type===mFilter||m.category===mFilter)&&(!mQuery||(m.title+m.org+m.tag+m.body).toLowerCase().includes(mQuery)));ml.innerHTML=list.map(matchCard).join('')||'<p class="lead">No match found. Try another search or filter.</p>';
 const c=document.getElementById('matchCount');if(c)c.textContent=list.length+' match'+(list.length===1?'':'es')+' shown • Updated '+MD.updated+' • Official + unofficial tournaments';}
renderMatches();
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');mFilter=b.dataset.filter;renderMatches()});
window.searchMatches=q=>{mQuery=q.trim().toLowerCase();renderMatches()};
const sl=document.getElementById('sourceList');if(sl)sl.innerHTML=MD.sources.map(x=>`<a class="card srccard" href="${x.url}" target="_blank" rel="noopener"><h3>${x.name}</h3><p>${x.note}</p><span class="srcgo">Open source &rarr;</span></a>`).join('');
const cd=document.getElementById('countdown');
if(cd){const target=new Date('2026-12-31T00:00:00+06:00');const tick=()=>{let d=Math.max(0,target-Date.now());let days=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60,s=Math.floor(d/1e3)%60;cd.innerHTML=[[days,'DAYS'],[h,'HOURS'],[m,'MINUTES'],[s,'SECONDS']].map(x=>`<div><b>${String(x[0]).padStart(2,'0')}</b>${x[1]}</div>`).join('')};tick();setInterval(tick,1000)}
function playerCard(p,i){return `<article class="player" onclick="openPlayer(${i})"><div class="num">0${i+1}</div><img loading="lazy" src="${A[p.img]}" alt="${p.name}"><div class="info"><span class="badge">${p.badge}</span><h3>${p.name}</h3><p class="role">${p.role}</p><p>Kills: ${p.kills} Global Finals kills</p></div></article>`}
const grid=document.getElementById('rosterGrid');
function renderPlayers(list){if(grid)grid.innerHTML=list.map(p=>playerCard(p,players.indexOf(p))).join('')||'<p>No warrior found.</p>'}
renderPlayers(players);
const prev=document.getElementById('playerPreview');if(prev)prev.innerHTML=players.slice(0,3).map((p,i)=>playerCard(p,i)).join('');
window.filterPlayers=q=>{q=q.toLowerCase();renderPlayers(players.filter(p=>(p.name+p.role).toLowerCase().includes(q)))};
window.openPlayer=i=>{const p=players[i],modal=document.getElementById('playerModal');if(!modal){location.href='players.html';return}
document.getElementById('mImg').src=A[p.img];mName.textContent=p.name;mRole.textContent=p.role;mBadge.textContent=p.badge;mBio.textContent=p.bio;
mStats.innerHTML=`<b>Global Finals kills: ${p.kills}</b><div class="bar"><i style="width:${p.kills}%"></i></div><b>Kill participation: ${p.share}%</b><div class="bar"><i style="width:${p.share*3}%"></i></div>`;modal.classList.add('open')};
const sb=document.getElementById('statBars');if(sb)sb.innerHTML=players.slice().sort((a,b)=>b.kills-a.kills).map(p=>`<b>${p.name} — ${p.kills} kills (${p.share}%)</b><div class="bar"><i data-w="${p.share*3}"></i></div>`).join('');
const cmpA=document.getElementById('cmpA'),cmpB=document.getElementById('cmpB');
if(cmpA){[cmpA,cmpB].forEach((s,i)=>{s.innerHTML=players.map((p,j)=>`<option value="${j}">${p.name}</option>`).join('');s.value=i;s.onchange=compare});compare()}
function compare(){const a=players[cmpA.value],b=players[cmpB.value];cmpOut.innerHTML=[a,b].map(p=>`<div style="display:flex;gap:16px;align-items:center;margin:14px 0"><img src="${A[p.img]}" style="width:74px;height:90px;object-fit:cover;object-position:top;border-radius:14px"><div style="flex:1"><b style="font-family:'Archivo Black';font-size:22px">${p.name}</b><p class="role">${p.role}</p><div class="bar"><i style="width:${p.kills}%"></i></div><p>${p.kills} kills • ${p.share}% participation</p></div></div>`).join('')+`<p style="font-weight:900;color:var(--gold)">${a.kills===b.kills?'Dead even.':(a.kills>b.kills?a.name:b.name)+' leads on Global Finals kills.'}</p>`}
const quiz=[{q:"What is Team Infinity's slogan?",o:["The Top Is Only Where We Begin.","Play Hard Stay Humble","Fear None"],a:0},{q:"How many points won the FFWS Bangladesh 2026 Fall title?",o:["120","165","210"],a:1},{q:"Who captains the squad?",o:["ROMAN","MATRIX","MIKEY"],a:2},{q:"Where were the FFWS Global Finals 2026 held?",o:["Bangkok","Jakarta","Dhaka"],a:0}];
let qi=0,score=0;
function showQ(){const qt=document.getElementById('qText');if(!qt)return;if(qi>=quiz.length){qt.textContent='Quiz complete!';qOpts.innerHTML='';qScore.textContent=`Score: ${score}/${quiz.length} ${score===quiz.length?'— TRUE INFINITY BLOOD':''}`;return}qt.textContent=`Q${qi+1}. ${quiz[qi].q}`;qOpts.innerHTML=quiz[qi].o.map((o,i)=>`<button onclick="ans(${i})">${o}</button>`).join('');qScore.textContent=`Score: ${score}`}
window.ans=i=>{if(i===quiz[qi].a){score++;toast('Correct!')}else toast('Wrong — #INFinity');qi++;showQ()};showQ();
let votes=JSON.parse(localStorage.getItem('infVotes')||'[12,18,9,7,5]');
function renderPoll(){const el=document.getElementById('pollOpts');if(!el)return;const t=votes.reduce((a,b)=>a+b,0);el.innerHTML=players.map((p,i)=>`<button onclick="vote(${i})">${p.name} — ${Math.round(votes[i]/t*100)}% (${votes[i]})</button>`).join('')}
window.vote=i=>{votes[i]++;localStorage.setItem('infVotes',JSON.stringify(votes));renderPoll();pollMsg.textContent='Vote counted. #INFinity'};renderPoll();
window.makeCard=()=>{const c=fanCanvas,x=c.getContext('2d');const g=x.createLinearGradient(0,0,800,450);g.addColorStop(0,'#7a0016');g.addColorStop(1,'#12020a');x.fillStyle=g;x.fillRect(0,0,800,450);const img=new Image();img.onload=()=>{x.drawImage(img,40,60,300,300);x.fillStyle='#ffc400';x.font='900 34px Arial';x.fillText('TEAM INFINITY',370,130);x.fillStyle='#fff';x.font='900 50px Arial';x.fillText((fanName.value||'INFINITY FAN').toUpperCase().slice(0,14),370,200);x.font='700 27px Arial';x.fillText("The Top Is Only Where We Begin.",370,260);x.fillText('FFWS BD CHAMPIONS',370,310);dlCard.href=c.toDataURL('image/png');dlCard.style.display='inline-block';toast('Fan card ready')};img.src=A.logo};
window.openLight=s=>{lightImg.src=s;lightbox.classList.add('open')};
window.toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)};
window.shareSite=()=>{if(navigator.share)navigator.share({title:'TEAM INFINITY',text:"The Top Is Only Where We Begin. #INFinity",url:location.href});else{navigator.clipboard.writeText(location.href);toast('Link copied')}};
addEventListener('scroll',()=>{const h=document.documentElement;const pr=document.getElementById('progress');if(pr)pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';const tb=document.getElementById('topBtn');if(tb)tb.style.display=h.scrollTop>700?'block':'none'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');e.target.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count;let v=0;const step=Math.max(1,end/60);const t=setInterval(()=>{v+=step;if(v>=end){v=end;clearInterval(t)}el.textContent=Math.floor(v).toLocaleString()},24)});e.target.querySelectorAll('.bar i[data-w]').forEach(b=>b.style.width=b.dataset.w+'%')}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const cv=document.getElementById('particles');
if(cv){const ctx=cv.getContext('2d');let W,H,ps=[];function resize(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}resize();addEventListener('resize',resize);for(let i=0;i<90;i++)ps.push({x:Math.random()*2000,y:Math.random()*1200,r:Math.random()*2.6+.6,s:Math.random()*1.1+.3,c:Math.random()>.5?'#ffc400':'#ff3355'});(function loop(){ctx.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.s;p.x+=Math.sin(p.y/40)*.4;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}ctx.beginPath();ctx.arc(p.x%W,p.y,p.r,0,7);ctx.fillStyle=p.c;ctx.globalAlpha=.75;ctx.fill()});ctx.globalAlpha=1;requestAnimationFrame(loop)})()}

window.openMenu=()=>{drawer.classList.add('open');drawerOverlay.classList.add('show');document.body.style.overflow='hidden'};window.closeMenu=()=>{drawer.classList.remove('open');drawerOverlay.classList.remove('show');document.body.style.overflow=''};addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

window.toggleTheme=()=>{const l=document.body.classList.toggle('light');try{localStorage.setItem('infTheme',l?'light':'dark')}catch(e){}document.querySelectorAll('.themeLabel').forEach(s=>s.textContent=l?'DARK':'LIGHT')};
