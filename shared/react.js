/*GRX:BEGIN shared reactions: source GameRoom Web/shared/react.js, copied into each game by shared/sync.py (edit there, not here) */
const GRX=(()=>{
const EMO=['😂','😭','😤','🔥','😱','👀','🙏','😏','🤦🏾','💀','👑','💃','😎','🥲','❤️','👏🏾'];
const PHR=['Oya, play!','Abeg!','Na wa o!','Wahala dey o!','Ehn ehn!','I go win you!','Well played!','Wait for me!','Check up loading…','No vex'];
/* computer players: what they send at each moment, and how often (p) */
const MO={
  hit:{p:.7,e:['😭','😤','😱','💀','🙏'],l:['Why me?!','Haba!','You no get heart!','Na wa o!','I will remember this…','Wicked person!','Ah, God dey o']},
  cheeky:{p:.5,e:['😏','😂','😎','💃'],l:['Carry am!','Sorry o 😂','Na game, no vex','Take that!','Hehehe','Oya, eat am']},
  win:{p:.85,e:['👑','💃','🔥','😎'],l:['Champion!','Too easy','Who’s next?','I told you!','Bow for me']},
  lose:{p:.45,e:['🥲','🤦🏾','😭'],l:['Rematch!','I was robbed!','Next time…','Ehn, it’s fine']},
  close:{p:.4,e:['😤','👀','😏'],l:['Last card o!','Watch me now','Almost there…']},
};
const REPLY={hit:['😭','😤','🙏','😂'],cheeky:['😏','😂','💃','😎']};
const SAD=new Set(['😭','🥲','🙏']),MAD=new Set(['😤','😱','💀','🤦🏾']),FLEX=new Set(['👑','🔥','💃','😎','👏🏾','❤️']),LOL=new Set(['😂','😏','👀']);
const LINES=new Set(Object.values(MO).flatMap(m=>m.l));
const H=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch{}};
let C=null,last=0,aim=null,qT=0,gcool=0;const cool={},rl={};
const CSS=`
.grx-tray{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 64px);transform:translateX(-50%);background:#fffaf0;color:#2a0a10;border-radius:22px;padding:10px;box-shadow:0 16px 40px rgba(0,0,0,.5);z-index:85;width:min(94vw,420px);animation:grxIn .18s ease-out;font-family:inherit}
.grx-tray button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.grx-to{display:flex;gap:6px;align-items:center;overflow-x:auto;padding:0 2px 8px;scrollbar-width:none}
.grx-to span{font-weight:800;font-size:13px;opacity:.6;flex:none}
.grx-to button{flex:none;border-radius:999px;padding:5px 12px;font-weight:700;font-size:14px;background:#efe3c9!important}
.grx-to button.on{background:#2a0a10!important;color:#fffaf0}
.grx-em{display:grid;grid-template-columns:repeat(8,1fr);gap:2px}
.grx-em button{font-size:28px;height:46px;border-radius:12px;line-height:1}
.grx-em button:active{background:#f0e3c8}
.grx-ph{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.grx-ph button{background:#f1e4c9;border-radius:999px;padding:6px 12px;font-weight:700;font-size:15px}
.grx-big{position:fixed;left:0;top:0;z-index:90;pointer-events:none;font-size:76px;line-height:1;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45));will-change:transform,opacity}
.grx-pt{position:fixed;left:0;top:0;z-index:89;pointer-events:none;font-size:28px;line-height:1;will-change:transform,opacity}
.grx-cap,.grx-bub{position:fixed;left:0;top:0;z-index:91;pointer-events:none;background:#fffaf0;color:#2a0a10;font-weight:800;border-radius:999px;padding:4px 12px;font-size:14px;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:80vw;overflow:hidden;text-overflow:ellipsis}
.grx-bub{border-radius:18px;padding:7px 14px;font-size:17px;background:#fff}
.grx-bub small{font-size:12px;opacity:.6;display:block}
.grx-q{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 64px);transform:translateX(-50%);z-index:86;display:flex;align-items:center;gap:2px;background:#2a0a10;color:#fffaf0;border-radius:999px;padding:4px 6px 4px 14px;box-shadow:0 10px 28px rgba(0,0,0,.5);animation:grxIn .2s ease-out;white-space:nowrap;font-family:inherit}
.grx-q span{font-weight:800;font-size:14px;margin-right:4px}
.grx-q button{border:0;background:none;font-size:26px;width:42px;height:42px;border-radius:50%;cursor:pointer;line-height:1}
.grx-q button:active{background:rgba(255,255,255,.15)}
.grx-q .x{font-size:15px;color:#fffaf0;opacity:.7;width:32px}
.grx-shake{animation:grxShake .45s}
@keyframes grxIn{from{opacity:0;transform:translate(-50%,-8px) scale(.94)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes grxShake{0%,100%{translate:0}15%{translate:-8px 2px}30%{translate:7px -2px}45%{translate:-6px 1px}60%{translate:5px 0}80%{translate:-3px 0}}
@media (prefers-reduced-motion:reduce){.grx-shake{animation:none}}`;
const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

function init(cfg){
  C=cfg;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  cfg.btn.addEventListener('click',e=>{e.stopPropagation();document.getElementById('grxTray')?close():open()});
  document.addEventListener('pointerdown',e=>{if(document.getElementById('grxTray')&&!e.target.closest('#grxTray')&&!e.target.closest('#'+cfg.btn.id))close()});
}
const others=()=>{const me=C.me();return C.players().filter(p=>p.id!==me)};
function open(){
  if(!C.active())return;close();closeQ();const ps=others();if(aim&&!ps.some(p=>p.id===aim))aim=null;
  const t=document.createElement('div');t.id='grxTray';t.className='grx-tray';
  t.innerHTML=(ps.length?`<div class="grx-to"><span>To</span><button data-to="" class="${aim?'':'on'}">Everyone</button>${ps.map(p=>`<button data-to="${H(p.id)}" class="${aim===p.id?'on':''}">${H(p.name)}</button>`).join('')}</div>`:'')
    +`<div class="grx-em">${EMO.map(x=>`<button data-e="${x}" aria-label="Send ${x}">${x}</button>`).join('')}</div><div class="grx-ph">${PHR.map(x=>`<button data-e="${H(x)}">${H(x)}</button>`).join('')}</div>`;
  document.body.appendChild(t);
  t.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;
    if(b.dataset.to!=null){aim=b.dataset.to||null;t.querySelectorAll('[data-to]').forEach(x=>x.classList.toggle('on',x===b));return}
    if(Date.now()-last<1000)return;last=Date.now();C.send(b.dataset.e,aim);close()};
}
function close(){document.getElementById('grxTray')?.remove()}
function closeQ(){clearTimeout(qT);document.getElementById('grxQ')?.remove()}

/* host: clean what a phone (or a bot) sent before relaying it. Strangers can only send the set emoji and phrases. */
function check(pid,e,to,l,bot){
  e=String(e||'');if(!EMO.includes(e)&&!PHR.includes(e))return null;
  const now=Date.now();if(!bot&&(rl[pid]||0)>now)return null;rl[pid]=now+700;
  to=to?String(to):null;if(to===pid||(to&&!C.players().some(p=>p.id===to)))to=null;
  return{pid,e,to,l:bot&&LINES.has(l)?l:null};
}

function pt(pid){
  const el=pid&&C.anchor(pid);
  if(el){const r=el.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)return{x:r.left+r.width/2,y:r.top+r.height/2,h:r.height,el}}
  return{x:innerWidth/2,y:innerHeight*.4,h:0,el:null};
}
const clampX=x=>Math.max(56,Math.min(innerWidth-56,x)),clampY=y=>Math.max(70,Math.min(innerHeight-70,y));
const T=(x,y,s=1,r=0)=>`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${r}deg)`;
function add(cls,html){const d=document.createElement('div');d.className=cls;d.innerHTML=html;document.body.appendChild(d);return d}
function label(cls,html,x,y,ms){const d=add(cls,html);const w=d.offsetWidth;const lx=Math.max(8,Math.min(innerWidth-w-8,x-w/2));
  d.animate([{transform:`translate(${lx}px,${y+8}px)`,opacity:0},{transform:`translate(${lx}px,${y}px)`,opacity:1,offset:.1},{transform:`translate(${lx}px,${y}px)`,opacity:1,offset:.85},{transform:`translate(${lx}px,${y-10}px)`,opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove();return d}
function shake(el){if(!el||quiet())return;el.classList.remove('grx-shake');void el.offsetWidth;el.classList.add('grx-shake');setTimeout(()=>el.classList.remove('grx-shake'),500)}
function burst(e,x,y){if(quiet())return;for(let k=0;k<8;k++){const a=(k/8)*Math.PI*2+Math.random()*.6,d=60+Math.random()*60,p=add('grx-pt',e);
  p.animate([{transform:T(x,y,.4),opacity:1},{transform:T(x+Math.cos(a)*d,y+Math.sin(a)*d-20,1,(Math.random()-.5)*90),opacity:0}],{duration:700+Math.random()*250,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'}).onfinish=()=>p.remove()}}
function snd(e){const t=C.tone;if(!t)return;try{
  if(SAD.has(e))[392,370,349,311].forEach((f,i)=>t(f,i<3?.22:.6,'triangle',.07,i*.24));
  else if(MAD.has(e)){t(140,.35,'sawtooth',.05);t(70,.4,'square',.04,.03)}
  else if(FLEX.has(e))[523,659,784,1047].forEach((f,i)=>t(f,.16,'triangle',.06,i*.08));
  else if(LOL.has(e))[740,620,740,620,740].forEach((f,i)=>t(f,.07,'sine',.05,i*.08));
  else t(880,.1,'sine',.06)}catch{}}
function whoosh(){try{C.tone&&[300,450,650].forEach((f,i)=>C.tone(f,.09,'triangle',.025,i*.05))}catch{}}

/* everyone's phone: draw a reaction. from = sender, to = target (or null for everyone), l = a computer player's line */
function show(from,e,to,l){
  if(!C||!C.active())return;if(to===from)to=null;
  const me=C.me(),A=pt(from),name=C.name(from),toName=to?C.name(to):'';
  if(!EMO.includes(e)){ // a phrase: speech bubble at the sender
    label('grx-bub',`${to?`<small>${H(name)} → ${H(toName)}</small>`:`<small>${H(name)}</small>`}${H(e)}`,clampX(A.x),clampY(A.y<innerHeight/2?A.y+A.h/2+6:A.y-A.h/2-56),2600);
    snd('');if(to===me)vib(25);return;
  }
  const B=to?pt(to):null,end={x:clampX(B?B.x:A.x),y:clampY(B?B.y:A.y-30)},st={x:clampX(A.x),y:clampY(A.y)};
  const big=add('grx-big',e),fly=B?650:250;
  const kf=B?[{transform:T(st.x,st.y,.3),opacity:0},{transform:T(st.x,st.y,1.2),opacity:1,offset:.15},{transform:T((st.x+end.x)/2,Math.min(st.y,end.y)-90,1.5,200),offset:.55},{transform:T(end.x,end.y,1.7,360),opacity:1}]
    :[{transform:T(st.x,st.y,.3),opacity:0},{transform:T(end.x,end.y,1.5),opacity:1}];
  if(B)whoosh();
  big.animate(kf,{duration:fly,easing:'cubic-bezier(.3,.6,.4,1)',fill:'forwards'}).onfinish=()=>{
    burst(e,end.x,end.y);snd(e);
    if(B&&(SAD.has(e)||MAD.has(e)||LOL.has(e)))shake(B.el);
    if(to===me||(!to&&from!==me))vib(to===me?[30,40,30]:15);
    big.animate([{transform:T(end.x,end.y,1.7,0)},{transform:T(end.x,end.y,1,0),offset:.12},{transform:T(end.x,end.y,1.05,0),opacity:1,offset:.8},{transform:T(end.x,end.y-40,.9,0),opacity:0}],{duration:1500,easing:'ease-out',fill:'forwards'}).onfinish=()=>big.remove();
    label('grx-cap',to?`${H(name)} → ${H(to===me?'you':toName)}`:H(name),end.x,end.y+52,1500);
  };
  if(l)label('grx-bub',`<small>${H(name)}</small>${H(l)}`,clampX(A.x),clampY(A.y<innerHeight/2?A.y+A.h/2+6:A.y-A.h/2-56),2800);
}

/* a quick reply chip on the phone of whoever just got hit (or did the hitting) */
function prompt(at,kind){
  if(!C.active()||!REPLY[kind]||document.getElementById('grxTray'))return;closeQ();
  const d=add('grx-q',`<span>${kind==='hit'?'Reply to':'Tease'} ${H(C.name(at))}</span>${REPLY[kind].map(x=>`<button data-e="${x}" aria-label="Send ${x}">${x}</button>`).join('')}<button class="x" aria-label="Close">✕</button>`);
  const y=C.qY&&C.qY();if(y!=null)d.style.top=Math.max(60,Math.min(innerHeight-70,y))+'px';
  d.id='grxQ';d.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.e&&Date.now()-last>=1000){last=Date.now();C.send(b.dataset.e,at)}closeQ()};
  qT=setTimeout(closeQ,5000);
}

/* a computer player reacts (host phone only) */
function bot(pid,k,target){
  const m=MO[k];if(!m||(!GRX.always&&Math.random()>m.p))return;
  const now=Date.now();if(now<gcool||(cool[pid]||0)>now)return;gcool=now+2500;cool[pid]=now+7000;
  const e=pick(m.e),l=GRX.always||Math.random()<.7?pick(m.l):null;
  setTimeout(()=>{if(C.active())C.relay(pid,e,target||null,l,true)},(GRX.always?300:700+Math.random()*900));
}

/* every phone calls this once per new game moment: k = hit | win | close, a = who did it, v = who it hit (for win: optional list of losers) */
function moment(k,a,v){
  if(!C||!C.active())return;const mine=C.mine;
  if(k==='hit'&&a&&v&&a!==v){
    if(mine(v)&&!mine(a))prompt(a,'hit');else if(mine(a)&&!mine(v))prompt(v,'cheeky');
  }
  if(!C.host())return;
  if(k==='hit'&&a&&v&&a!==v){if(C.isBot(v)&&(Math.random()<.75||!C.isBot(a)))bot(v,'hit',a);else if(C.isBot(a))bot(a,'cheeky',v)}
  else if(k==='win'){if(a&&C.isBot(a))bot(a,'win');else{const ls=(Array.isArray(v)?v:C.players().map(p=>p.id)).filter(id=>id!==a&&C.isBot(id));if(ls.length)bot(pick(ls),'lose',a)}}
  else if(k==='close'&&a&&C.isBot(a))bot(a,'close');
}
return{init,show,check,moment,prompt,close,EMO,PHR,always:false};
})();
window.__grx=GRX;
/*GRX:END*/
