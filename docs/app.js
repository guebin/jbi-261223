'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const two=n=>String(n).padStart(2,'0');
const stamp=s=>Math.floor(s/60)+':'+two(Math.floor(s%60));
const paths={
 first:'M6 5v14M19 5l-10 7 10 7z',prev:'M16 5 6 12l10 7z',next:'M8 5l10 7-10 7z',
 list:'M4 6h2m3 0h11M4 12h2m3 0h11M4 18h2m3 0h11',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15.2 15.2 21 21',
 full:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',exit:'M3 9h6V3M15 3v6h6M3 15h6v6M21 15h-6v6',
 close:'M5 5l14 14M19 5 5 19',play:'M7 4v16l13-8z',big:'M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7',down:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
 laptop:'M5 5h14v10H5zM2 19h20M10 8.2l2.8 6 1-2.4 2.4-1z',paper:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',book:'M12 6Q7.5 3.4 3 5v13.5q4.5-1.6 9 1 4.5-2.6 9-1V5q-4.5-1.6-9 1zM12 6v13.5',flag:'M6 21V4M6 5h11l-2.5 3.6L17 12.4H6',
 spark:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.4 2.4M15.6 15.6 18 18M18 6l-2.4 2.4M8.4 15.6 6 18',
 table:'M3 5h18v14H3zM3 10h18M3 14.5h18M10 10v9',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'
};
const icon=(k,c='')=>`<svg class="i ${c}" aria-hidden="true" viewBox="0 0 24 24" fill="${['play','first','prev','next'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;

const deck=BOOK.deck,films=BOOK.videos,lines=BOOK.comics,chapters=deck.chapters;
const chapter=k=>chapters.find(c=>c.key===k),filmsOf=k=>films.filter(v=>v.sec===k),film=id=>films.find(v=>v.id===id);
// 첫 장 · 목차 · 영상마다 한 장(왼쪽 만화, 오른쪽 영상) · 마무리 — 전하는 말이 같은 영상은 together 로 묶어 한 상자에 담는다
const joined=id=>(deck.together||[]).find(t=>t.films.includes(id));
const frames=c=>filmsOf(c.key).flatMap(v=>{const t=joined(v.id);if(!t)return [{key:v.id,sec:c.key,kind:'pair',title:v.title,films:[v],comic:v.id}];return t.films[0]===v.id?[{key:t.key,sec:c.key,kind:'pair',title:t.title,films:t.films.map(film),comic:t.comic}]:[]});
const pages=[...deck.pages.filter(p=>!p.sec),...chapters.flatMap(c=>[...deck.pages.filter(p=>p.sec===c.key),...frames(c)])];   // 만화만 있는 장(인트로 · 마무리)은 그 장의 맨 앞
const pageAt=k=>pages.find(p=>p.key===k)||pages.find(p=>p.films?.some(v=>v.id===k))||pages.find(p=>p.sec===k),saveAs=v=>`정봉이 ${chapter(v.sec).title.replace('정봉이 ','')} - ${v.title}.mp4`;
const fresh=p=>BOOK.stamp?.[p]?`${p}?v=${BOOK.stamp[p]}`:p;for(const v of films){v.src=fresh(v.src);v.poster=fresh(v.poster)}   // 파일이 바뀌면 주소도 바뀐다(build.sh 의 stamp)
const comicOf=id=>({src:fresh(`assets/comic/${id}.jpg`),alt:'네 컷 만화. '+(lines[id]||[]).join(' / ')});
// 영상 다루기 — 하니의 강의노트 «All You Need Is Agentic AI» 재생기를 가져와 다듬었다
// 끌면 그 자리를 확대 · 핀치/휠로 확대 · 두 손가락으로 옮기기 · 1 2초 뒤로 · 2 재생/멈춤 · 3 2초 앞으로 · 장면 단추
function zoomable(el){
 if(!el||!(window.CSS&&CSS.supports('object-view-box','inset(0px)')))return;
 const host=el.parentElement,reset=document.createElement('button'),rect=document.createElement('i');
 let box=null,start=null,swallow=false;
 reset.className='unzoom';reset.textContent='확대 풀기';reset.hidden=true;rect.className='zoomrect';rect.hidden=true;host.append(reset,rect);
 const full=()=>[0,0,el.videoWidth,el.videoHeight];
 const apply=()=>{
  if(!box){el.style.objectViewBox='';reset.hidden=true;return}
  const [x,y,w,h]=box,W=el.videoWidth,H=el.videoHeight;
  el.style.objectViewBox=`inset(${y}px ${W-x-w}px ${H-y-h}px ${x}px)`;reset.hidden=false;
 };
 const at=(cx,cy)=>{const r=el.getBoundingClientRect(),[bx,by,bw,bh]=box||full(),s=Math.min(r.width/bw,r.height/bh);
  return [bx+(cx-(r.left+(r.width-bw*s)/2))/s,by+(cy-(r.top+(r.height-bh*s)/2))/s]};
 const clamp=(x,y,w,h)=>{const W=el.videoWidth,H=el.videoHeight;w=Math.min(W,Math.max(24,w));h=Math.min(H,Math.max(24,h));
  return [Math.min(W-w,Math.max(0,x)),Math.min(H-h,Math.max(0,y)),w,h]};
 reset.onclick=()=>{box=null;apply()};
 el.addEventListener('pointerdown',e=>{
  if(e.button||!el.videoWidth||e.pointerType==='touch')return;
  if(e.clientY>el.getBoundingClientRect().bottom-56)return;      // 아래 재생 막대는 그대로 쓴다
  start=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);
 });
 el.addEventListener('pointermove',e=>{
  if(!start)return;const [sx,sy]=start,w=Math.abs(e.clientX-sx),h=Math.abs(e.clientY-sy);if(w<8&&h<8)return;
  const r=host.getBoundingClientRect();
  Object.assign(rect.style,{left:Math.min(sx,e.clientX)-r.left+'px',top:Math.min(sy,e.clientY)-r.top+'px',width:w+'px',height:h+'px'});rect.hidden=false;
 });
 el.addEventListener('pointerup',e=>{
  if(!start)return;const [sx,sy]=start;start=null;rect.hidden=true;
  if(Math.abs(e.clientX-sx)<12||Math.abs(e.clientY-sy)<12)return;
  const [a,b]=at(sx,sy),[c,d]=at(e.clientX,e.clientY);
  box=clamp(Math.min(a,c),Math.min(b,d),Math.abs(c-a),Math.abs(d-b));apply();swallow=true;
 });
 el.addEventListener('click',e=>{if(swallow){swallow=false;e.preventDefault();e.stopPropagation()}},true);
 el.addEventListener('wheel',e=>{
  if(!el.videoWidth)return;e.preventDefault();
  const pinch=e.ctrlKey,mouse=!pinch&&Math.abs(e.deltaY)>=40&&!e.deltaX&&Number.isInteger(e.deltaY),[bx,by,bw,bh]=box||full();
  if(!pinch&&!mouse){
   if(!box)return;const r=el.getBoundingClientRect(),s=Math.min(r.width/bw,r.height/bh);
   box=clamp(bx+e.deltaX/s,by+e.deltaY/s,bw,bh);apply();return;
  }
  const f=Math.exp(e.deltaY*(pinch?.012:.0022)),[px,py]=at(e.clientX,e.clientY);
  if(f>1&&!box)return;
  if(bw*f>=el.videoWidth-1||bh*f>=el.videoHeight-1){box=null;apply();return}
  box=clamp(px-(px-bx)*f,py-(py-by)*f,bw*f,bh*f);apply();
 },{passive:false});
}
function flash(v,text){
 let tag=$('.flash',v.parentElement);if(!tag){tag=document.createElement('b');tag.className='flash';v.parentElement.append(tag)}
 tag.textContent=text;tag.classList.remove('on');void tag.offsetWidth;tag.classList.add('on');
}
const playerHtml=(v,auto)=>`<div class="frame" style="--w:${v.size[0]};--h:${v.size[1]}"><video playsinline muted controls preload="metadata" poster="${v.poster}" src="${v.src}"${auto?' autoplay':''}></video>${auto?'':`<button class="start" data-start aria-label="${esc(v.title)} 재생">${icon('play')}</button>`}</div>`;
const sceneList=v=>v.scenes.map(([s,t])=>`<button data-scene="${s}"><time>${stamp(s)}</time><span>${esc(t)}</span></button>`).join('');
function wire(root,t=0,auto=false){
 const v=$('video',root);if(!v)return;zoomable(v);
 const marks=$$('[data-scene]',root),go=$('[data-start]',root);
 const now=()=>{const m=marks.filter(b=>+b.dataset.scene<=v.currentTime+.05).pop();marks.forEach(b=>b.classList.toggle('on',b===m&&!!(v.currentTime||!v.paused)));for(const p of $$('[data-said]',root))p.hidden=+p.dataset.said>v.currentTime+.05};   // 둘째 말은 학생이 그 말을 할 때 나타난다
 v.ontimeupdate=now;v.onplay=()=>{if(go)go.hidden=true;now()};
 v.onerror=()=>{if(v.getAttribute('src')&&!$('.lost',root))v.parentElement.insertAdjacentHTML('afterend','<p class="lost">영상을 재생할 수 없습니다. 내려받아 보십시오.</p>')};
 if(go)go.onclick=()=>v.play().catch(()=>{});
 marks.forEach(b=>b.onclick=()=>{v.currentTime=+b.dataset.scene;v.play().catch(()=>{})});
 if(t){if(v.readyState)v.currentTime=t;else v.addEventListener('loadedmetadata',()=>{v.currentTime=t},{once:true})}
 if(auto||t)v.play().catch(()=>{});
}
function playerKey(key){
 const v=dialog.open?$('video',dialog):$('#app video');if(!v)return false;
 if(key==='2'){v.paused?v.play().catch(()=>{}):v.pause();flash(v,v.paused?'멈춤':'재생')}
 else{const d=key==='1'?-2:2;v.currentTime=Math.max(0,Math.min((v.duration||1e9)-.05,v.currentTime+d));flash(v,d<0?'2초 뒤로':'2초 앞으로')}
 return true;
}
const comic=(id,c='')=>{const x=comicOf(id);return `<section class="block comic ${c}"><button class="pic" data-big="${id}" aria-label="만화 크게 보기"><img src="${x.src}" alt="${esc(x.alt)}"></button></section>`};
const shot=(v,name)=>v.wait?`<p class="lost">${esc(v.title)} 영상을 준비하고 있습니다.</p>`:`<a class="pic" href="#${v.id}/play" aria-label="${esc(v.title)} 영상 보기"><img src="${v.poster}" alt=""><i>${icon('play')}</i><time>${stamp(v.len)}</time></a>${name?`<b><a href="#${v.id}/play">${esc(v.title)}</a></b>`:''}`;
const reel=L=>L.length>1?`<section class="block reel many of${L.length}"><h3>${esc(deck.names.video)}<small>${L.length}편</small></h3><div>${L.map(v=>`<div>${shot(v,true)}</div>`).join('')}</div></section>`:`<section class="block reel"><h3>${esc(deck.names.video)}${L[0].wait?'':`<a href="${L[0].src}" download="${esc(saveAs(L[0]))}">${icon('down')}내려받기</a>`}</h3>${shot(L[0])}</section>`;
// 목차 — 가운데 정봉이에서 장으로, 장에서 영상으로 가지가 뻗는다(하니 강의노트 첫 화면의 강의 지도)
function graph(){
 const G=deck.graph,W=1000,H=560,[cx,cy]=G.center,pos=([x,y])=>`left:${x/W*100}%;top:${y/H*100}%`;
 const bend=([a,b],[c,d],k)=>{const mx=(a+c)/2,my=(b+d)/2;return `M${a} ${b}Q${(mx+(d-b)*k).toFixed(1)} ${(my-(c-a)*k).toFixed(1)} ${c} ${d}`};
 let lines='',dots='',nodes='';
 G.hubs.forEach((h,i)=>{
  const c=chapter(h.key),side=h.at[0]<cx?1:-1,main=bend([cx,cy],h.at,.12*side*(h.at[1]<cy?1:-1));
  lines+=`<path class="trunk" d="${main}"/>`;dots+=[0,1.4].map(t=>`<circle r="3.6"><animateMotion dur="2.8s" begin="-${(t+i*.35).toFixed(2)}s" repeatCount="indefinite" path="${main}"/></circle>`).join('');
  const leaves=Object.entries(h.leaves).map(([id,at],n)=>{const v=pageAt(id),line=bend(h.at,at,.1*side);
   lines+=`<path class="twig" d="${line}"/>`;dots+=`<circle r="2.4"><animateMotion dur="2.2s" begin="-${(n*.4+i*.2).toFixed(2)}s" repeatCount="indefinite" path="${line}"/></circle>`;
   const where=at[0]<h.at[0]-70?'l':at[0]>h.at[0]+70?'r':at[1]<h.at[1]?'t':'b';
   return id!=='all'?`<a class="leaf ${where}" href="#${id}${v.films.length>1&&id!==v.key?'/play':''}" style="${pos(at)}">${esc(film(id)?.title||v.title)}</a>`:`<button class="leaf ${where}" data-do="all" style="${pos(at)}">영상 모두 보기</button>`}).join('');
  nodes+=`<div class="branch"><a class="hub" href="#${h.key}" style="${pos(h.at)}"><span>${icon(h.icon)}</span><b>${esc(c.title)}</b></a>${leaves}</div>`;
 });
 return `<div class="graph"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><circle class="ring" cx="${cx}" cy="${cy}" r="92"/><circle class="ring" cx="${cx}" cy="${cy}" r="116"/>${lines}<g class="flow">${dots}</g></svg><a class="heart" href="#home" style="${pos([cx,cy])}" aria-label="첫 장"><img src="assets/img/pet-14.png" alt=""></a>${nodes}</div>`;
}
// 주석 — 그 장에만 붙는 풀이(content/deck.json 의 remarks) · 제목 옆 별표와 짝
const remark=p=>{const r=deck.remarks?.[p.key];return r?`<p class="remark"><sup>*</sup><b>${esc(r[0])}</b> ${r.slice(1).map(esc).join('<br>')}</p>`:''};
// 맺으며 오른쪽 — 계정 요청 · 내려받기(content/deck.json 의 start). 주소가 아직 없으면 «준비 중»으로 보인다
const begin=()=>{const s=deck.start;if(!s)return '';const at=s.mail[1],real=!/^(x+|undefined)@/i.test(at);
 return `<section class="block begin"><h3>${esc(s.title)}</h3><div><img src="assets/img/pet-14.png" alt=""><h4>${esc(s.mail[0])}</h4><p class="at">${real?`<a href="mailto:${esc(at)}">${esc(at)}</a>`:esc(at)}</p><h4>${esc(s.get)}</h4><p class="gets">${s.files.map(([n,u])=>u?`<a class="get" href="${esc(u)}" target="_blank" rel="noopener">${icon('down')}${esc(n)}</a>`:`<span class="get wait">${icon('down')}${esc(n)}</span>`).join('')}</p>${(w=>w.length?`<small>${w.length<s.files.length?esc(w.map(([n])=>n).join(' · '))+'용은 ':''}준비 중</small>`:'')(s.files.filter(([,u])=>!u))}</div></section>`};
const kinds={
 title:()=>`<div class="cover"><div class="plate"><h1>${esc(deck.title)}</h1><p>${esc(deck.subtitle)}</p><img src="assets/img/pet-00.png" alt=""></div><p class="by">${esc(deck.who)}</p><p class="date">${esc(deck.date)}</p></div>`,
 toc:graph,
 pair:p=>`<div class="pair ${p.films.length>1?'more':''}">${comic(p.comic)}${reel(p.films)}</div>${remark(p)}<p class="credit">${esc(deck.credit)}</p>`,
 solo:p=>`<div class="pair one${p.key==='end'&&deck.start?' duo':''}">${comic(p.comic,'alone')}${p.key==='end'?begin():''}</div><p class="credit">${esc(deck.credit)}</p>`
};
const tabs=p=>p.sec&&p.key!=='end'&&pages.filter(q=>q.sec===p.sec).length>1?`<nav class="tabs" aria-label="이 장의 영상">${pages.filter(q=>q.sec===p.sec).map(q=>`<a href="#${q.key}"${q===p?' aria-current="true"':''}>${esc(q.title)}</a>`).join('')}</nav>`:p.key==='end'?`<button class="swap" data-do="all">${icon('table')}영상 모두 보기</button>`:'';
const sheet=()=>`<div class="sheet"><table><thead><tr><th>장</th><th>영상</th><th>학생이 한 말</th><th>길이</th><th>받기</th></tr></thead><tbody>${chapters.map(c=>filmsOf(c.key).map((v,i,L)=>`<tr>${i?'':`<th rowspan="${L.length}">${esc(c.title)}</th>`}<td><a href="#${v.id}/play">${esc(v.title)}</a></td><td>“${esc(v.say[0].slice(0,40))}${v.say[0].length>40?'…':''}”</td><td>${v.wait?'':stamp(v.len)}</td><td>${v.wait?'':`<a href="${v.src}" download="${esc(saveAs(v))}" aria-label="${esc(v.title)} 내려받기">${icon('down')}</a>`}</td></tr>`).join('')).join('')}</tbody></table></div>`;
function slide(p){
 const n=pages.indexOf(p)+1,c=chapter(p.sec);
 return `<section class="slide k-${p.kind}" data-key="${p.key}" aria-label="${esc(p.title)}">
 <header><a class="now" href="#${c?c.key:'home'}">${esc(c?c.title:deck.note)}</a><nav aria-label="장">${chapters.map(x=>`<a href="#${x.key}"${c===x?' aria-current="true"':''}>${esc(x.title)}</a>`).join('')}</nav></header>
 ${p.kind==='title'?'':`<h2><span>${esc(p.title)}${deck.remarks?.[p.key]?'<sup>*</sup>':''}</span>${tabs(p)}</h2>`}
 <div class="body">${kinds[p.kind](p)}</div>
 <div class="symbols"><a href="#home" title="처음 (Home)" aria-label="처음">${icon('first')}</a><button data-turn="-1" title="이전 (←)" aria-label="이전">${icon('prev')}</button><button data-turn="1" title="다음 (→)" aria-label="다음">${icon('next')}</button><a href="#toc" title="목차 (M)" aria-label="목차">${icon('list')}</a><button data-do="search" title="찾기 (/)" aria-label="찾기">${icon('search')}</button><button data-do="full" title="전체 화면 (F)" aria-label="전체 화면">${icon('full')}</button></div>
 <footer><span>${esc(deck.who)}</span><span>${esc(deck.note)}</span><span><em>${esc(deck.date)}</em><b>${n} / ${pages.length}</b></span></footer></section>`;
}
const app=$('#app'),dialog=$('#dialog');let current=pages[0],shown='';
function draw(){
 const [k,t]=decodeURIComponent(location.hash.slice(1)||'home').split('/'),p=pageAt(k)||pages[0];
 if(p!==current||!app.innerHTML){if(dialog.open)shut(true);current=p;app.innerHTML=slide(p);scrollTo(0,0);app.focus({preventScroll:true})}
 document.title=(p.kind==='title'?'':p.title+' · ')+deck.note;
 const v=film(k)||p.films?.[0];if(v&&t!==undefined)cinema(v,+t||0);else if(dialog.open&&shown)shut(true);
 for(const q of [pages[pages.indexOf(p)+1]])if(q?.sec){new Image().src=comicOf(q.comic).src;for(const x of q.films||[])if(x.poster)new Image().src=x.poster}
}
const turn=d=>{const p=pages[pages.indexOf(current)+d];if(p)location.hash=p.key};
function shut(quiet){
 const v=$('video',dialog);if(v){v.pause();v.removeAttribute('src');v.load()}
 if(dialog.open)dialog.close();dialog.innerHTML='';dialog.className='';
 if(shown){shown='';if(quiet!==true)history.replaceState(null,'','#'+current.key)}
 if(quiet!==true)app.focus({preventScroll:true});
}
function open(title,body,c=''){
 if(dialog.open)shut(true);dialog.className=c;dialog.setAttribute('aria-label',title);
 dialog.innerHTML=`<h3><span>${esc(title)}</span><button data-do="close" title="닫기 (Esc)" aria-label="닫기">${icon('close')}</button></h3><div class="in">${body}</div>`;dialog.showModal();
}
// 영상 — 하니 강의노트의 재생 창: 누르면 그 자리에서 재생 · 장면 단추 · 내려받기 · 좌우로 같은 장의 다른 영상
function cinema(v,t=0){
 if(v.wait)return;
 if(shown===v.id){const el=$('video',dialog);el.currentTime=t;el.play().catch(()=>{});return}
 const L=filmsOf(v.sec).filter(x=>!x.wait),i=L.indexOf(v),side=d=>L[(i+d+L.length)%L.length];
 open(chapter(v.sec).title+' · '+v.title,`<div class="film"><div class="view">${playerHtml(v,true)}</div><div class="side">
  <section class="block red"><h3>학생이 한 말</h3><div>${v.say.map((x,i)=>`<p class="say" data-said="${v.said?.[i]||0}"${v.said?.[i]?' hidden':''}>“${esc(x)}”</p>`).join('')}</div></section>
  <section class="block scenes"><h3>장면</h3><div>${sceneList(v)}</div></section></div></div>
  <div class="under"><span>${L.length===2?`<a href="#${side(1).id}/play">${esc(side(1).title)}${icon('next')}</a>`:L.length>1?`<a href="#${side(-1).id}/play">${icon('prev')}${esc(side(-1).title)}</a><a href="#${side(1).id}/play">${esc(side(1).title)}${icon('next')}</a>`:''}</span><a href="${v.src}" download="${esc(saveAs(v))}">${icon('down')}내려받기</a></div>`,'cinema');
 shown=v.id;wire(dialog,t,true);
}
const index=[...pages.map(p=>[chapter(p.sec)?.title||deck.note,p.title,'#'+p.key,(p.films||[]).map(v=>v.title+' '+v.say.join(' ')).join(' ')+' '+(lines[p.comic]||[]).join(' ')]),...films.flatMap(v=>(v.scenes||[]).map(([s,t])=>[v.title,stamp(s)+' '+t,`#${v.id}/${s}`,'']))];
function search(){
 open('찾기','<input type="search" placeholder="영상, 장면" aria-label="찾을 말"><div id="hits"></div>','find');
 const input=$('input',dialog),show=()=>{const q=input.value.trim().toLowerCase().split(/\s+/);
  $('#hits').innerHTML=index.filter(r=>q.every(w=>(r[0]+r[1]+r[3]).toLowerCase().includes(w))).slice(0,40).map(([c,t,h])=>`<a href="${h}"><small>${esc(c)}</small>${esc(t)}</a>`).join('')||'<p>찾은 것이 없습니다.</p>'};
 input.oninput=show;input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#hits a')?.click()};show();input.focus();
}
// 만화 — 크게 띄우고, 누르거나 → 를 치면 한 컷씩 다가간다(전체 → 1 → 2 → 3 → 4 → 전체)
let cut=0;
function big(k){
 const p=pageAt(k),x=comicOf(k);cut=0;
 open(p.title,`<button class="stage" data-cut="1" aria-label="다음 컷"><img src="${x.src}" alt="${esc(x.alt)}"></button><div class="under"><nav>${[1,2,3,4].map(n=>`<button data-at="${n}" aria-label="${n}번째 컷">${n}</button>`).join('')}<button data-at="0">전체</button></nav><span>${esc(deck.credit)}</span></div>`,'poster');look(0);
}
function look(n){cut=(n+5)%5;const s=$('.stage',dialog);if(!s)return;s.dataset.now=cut;$$('[data-at]',dialog).forEach(b=>b.classList.toggle('on',+b.dataset.at===cut))}
const fulled=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function full(){try{const e=document.documentElement;await(fulled()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(e.requestFullscreen||e.webkitRequestFullscreen).call(e))}catch(_){}}
const does={search,full,close:()=>shut(),all:()=>open('영상 모두 보기',sheet(),'list')};
document.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const b=e.target.closest('[data-turn],[data-do],[data-big],[data-cut],[data-at]');
 if(b?.dataset.cut)return look(cut+1);
 if(b?.dataset.at)return look(+b.dataset.at);
 if(b?.dataset.turn)return turn(+b.dataset.turn);
 if(b?.dataset.big)return big(b.dataset.big);
 if(b?.dataset.do)return does[b.dataset.do]();
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 if(a.getAttribute('aria-disabled')){e.preventDefault();return}
 if(dialog.open&&!shown)shut(true);
 if(a.getAttribute('href')===location.hash){e.preventDefault();draw()}
});
dialog.addEventListener('cancel',e=>{e.preventDefault();shut()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()}});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target.matches('input,textarea,select'))return;
 if(['1','2','3'].includes(e.key)&&playerKey(e.key)){e.preventDefault();return}
 const press=e.target.matches('a,button'),d=['ArrowRight','PageDown'].includes(e.key)||(e.key===' '&&!press)?1:['ArrowLeft','PageUp'].includes(e.key)?-1:0;
 if(dialog.open&&$('.stage',dialog)){if(d){e.preventDefault();look(cut+d)}return}
 if(dialog.open){if(d&&shown&&e.key!==' '){e.preventDefault();$$('.under span:first-child a',dialog).at(d>0?-1:0)?.click()}return}
 if(d){e.preventDefault();turn(d)}
 else if(e.key==='Home'){e.preventDefault();location.hash='home'}
 else if(e.key==='End'){e.preventDefault();location.hash=pages.at(-1).key}
 else if(e.key==='/'){e.preventDefault();search()}
 else if(e.key.toLowerCase()==='f')full();
 else if(e.key.toLowerCase()==='m')location.hash='toc';
},true);
let touch=null;
app.addEventListener('touchstart',e=>{touch=e.touches.length===1&&!e.target.closest('video,nav')?e.touches[0]:null},{passive:true});
app.addEventListener('touchend',e=>{if(!touch||dialog.open)return;const c=e.changedTouches[0],x=c.clientX-touch.clientX,y=c.clientY-touch.clientY;touch=null;if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*2.5)turn(x<0?1:-1)},{passive:true});
document.addEventListener('fullscreenchange',()=>{const b=$('[data-do="full"]');if(b)b.innerHTML=icon(fulled()?'exit':'full')});
if(new URLSearchParams(location.search).has('print')){document.documentElement.classList.add('print');app.innerHTML=pages.map(slide).join('')}   // 종이 · PDF — 모든 장을 한꺼번에
else{addEventListener('hashchange',draw);history.scrollRestoration='manual';draw()}
