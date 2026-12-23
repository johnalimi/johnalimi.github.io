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
  chatInit();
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

/* ---------- chat ----------
   Free text in games started with a code or invite link; quick phrases only when playing strangers online (cfg.online()).
   The host checks and masks every message before relaying it. Nothing is saved: the chat ends with the game.
   Mute hides a player on this phone; Report sends recent messages to the admin portal; Block (signed-in players) blocks their account. */
const BAD=['fuck','shit','bitch','cunt','nigga','nigger','pussy','whore','slut','porn','nazi','hitler','ashawo','ashewo','bastard','asshole','dick','rape','cock'];
const BADRE=new RegExp(BAD.join('|'),'gi');
const mask=t=>t.replace(BADRE,w=>w[0]+'✱'.repeat(w.length-1));
const cleanTx=x=>String(x??'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e]/g,' ').replace(/\s+/g,' ').trim().slice(0,120);
let LOG=[],room=null,unread=0;const muted=new Set(),crl={};
const CCSS=`
.grc-pan{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:min(100vw,520px);height:min(56vh,480px);background:#fffaf0;color:#2a0a10;border-radius:22px 22px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.45);z-index:84;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom);animation:grcUp .2s ease-out;font-family:inherit}
.grc-pan button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.grc-hd{display:flex;align-items:center;gap:8px;padding:12px 10px 6px 16px}
.grc-hd b{font-size:18px}.grc-hd small{flex:1;font-size:12px;opacity:.6}
.grc-hd .x{width:36px;height:36px;border-radius:50%;font-size:18px}
.grc-list{flex:1;overflow-y:auto;padding:4px 12px 8px;overscroll-behavior:contain}
.grc-m{margin:6px 0;max-width:82%}.grc-m.me{margin-left:auto;text-align:right}
.grc-m .who{display:block;font-size:12px;font-weight:800;opacity:.65;padding:0 4px 2px}
.grc-m .tx{display:inline-block;background:#efe3c9;border-radius:16px 16px 16px 4px;padding:7px 12px;font-size:16px;text-align:left;overflow-wrap:anywhere}
.grc-m.me .tx{background:#2a0a10;color:#fffaf0;border-radius:16px 16px 4px 16px}
.grc-sys{text-align:center;font-size:12px;opacity:.6;margin:8px 0}
.grc-empty{text-align:center;opacity:.55;margin-top:24px;font-size:14px}
.grc-ph{display:flex;gap:6px;overflow-x:auto;padding:4px 12px;scrollbar-width:none;flex:none}
.grc-ph button{flex:none;background:#f1e4c9!important;border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px}
.grc-in{display:flex;gap:8px;padding:6px 12px 12px;flex:none}
.grc-in input{flex:1;min-width:0;border:2px solid #e5d6b6;border-radius:999px;padding:10px 14px;font:inherit;font-size:16px;background:#fff;color:#2a0a10}
.grc-in input:focus{outline:none;border-color:#2a0a10}
.grc-in .send{width:44px;height:44px;border-radius:50%;background:#2a0a10!important;color:#fffaf0;font-size:18px;flex:none}
.grc-note{padding:6px 16px 14px;font-size:13px;opacity:.7;text-align:center;flex:none}
.grc-badge{position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;border-radius:9px;background:#e23b3b;color:#fff;font:800 11px/18px system-ui,sans-serif;text-align:center;padding:0 4px;pointer-events:none}
.grc-menu{position:fixed;z-index:88;background:#fff;color:#2a0a10;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);padding:6px;display:flex;flex-direction:column;min-width:150px}
.grc-menu button{text-align:left;padding:10px 12px;border-radius:10px;font-weight:700;font-size:15px}
.grc-menu button:active{background:#f1e4c9}
.grc-menu .bad{color:#b3261e}
@keyframes grcUp{from{transform:translate(-50%,30px);opacity:0}to{transform:translate(-50%,0);opacity:1}}`;
const hubUser=()=>{try{return JSON.parse(localStorage.getItem('gr.user')||'null')}catch{return null}};
function chatInit(){
  if(!C.chatBtn)return;const st=document.createElement('style');st.textContent=CCSS;document.head.appendChild(st);
  C.chatBtn.style.position='relative';C.chatBtn.addEventListener('click',e=>{e.stopPropagation();document.getElementById('grcPan')?chatClose():chatOpen()});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.grc-menu'))document.querySelector('.grc-menu')?.remove()});
  if(window.visualViewport)visualViewport.addEventListener('resize',fitPan);
}
function fitPan(){const pn=document.getElementById('grcPan'),vv=window.visualViewport;if(!pn||!vv)return;
  const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);pn.style.bottom=kb+'px';pn.style.height=Math.min(innerHeight*.56,480,vv.height-50)+'px';listEnd()}
function badge(){const b=C.chatBtn;if(!b)return;let el=b.querySelector('.grc-badge');if(!unread){el&&el.remove();return}
  if(!el){el=document.createElement('span');el.className='grc-badge';b.appendChild(el)}el.textContent=unread>9?'9+':unread}
function syncRoom(){const r=C.room&&C.room();if(r!==room){room=r;LOG=[];unread=0;badge()}}
const listEnd=()=>{const l=document.querySelector('#grcPan .grc-list');if(l)l.scrollTop=l.scrollHeight};
function rows(){const me=C.me(),vis=LOG.filter(m=>m.sys||!muted.has(m.pid));
  if(!vis.length)return`<div class="grc-empty">${C.online&&C.online()?'Say hi with a quick phrase 👋':'No messages yet. Say hi 👋'}</div>`;
  return vis.map((m,i)=>m.sys?`<div class="grc-sys">${H(m.x)}</div>`:`<div class="grc-m ${m.pid===me?'me':''}">${m.pid===me||(i&&vis[i-1].pid===m.pid&&!vis[i-1].sys)?'':`<button class="who" data-pid="${H(m.pid)}">${H(m.n)}</button>`}<span class="tx">${H(m.x)}</span></div>`).join('')}
function chatOpen(){
  if(!C.active())return;close();closeQ();syncRoom();chatClose();const strangers=!!(C.online&&C.online());
  const d=document.createElement('div');d.id='grcPan';d.className='grc-pan';d.setAttribute('role','dialog');d.setAttribute('aria-label','Chat');
  d.innerHTML=`<div class="grc-hd"><b>Chat</b><small>Only this game sees it. Not saved.</small><button class="x" aria-label="Close chat">✕</button></div>
    <div class="grc-list" aria-live="polite">${rows()}</div>
    <div class="grc-ph">${PHR.map(x=>`<button data-p="${H(x)}">${H(x)}</button>`).join('')}</div>
    ${strangers?'<div class="grc-note">Playing people you don’t know: quick phrases only.</div>':'<form class="grc-in"><input maxlength="120" placeholder="Type a message…" aria-label="Message" enterkeyhint="send" autocomplete="off"><button class="send" aria-label="Send">➤</button></form>'}`;
  document.body.appendChild(d);unread=0;badge();listEnd();fitPan();
  d.querySelector('.x').onclick=chatClose;
  d.querySelector('.grc-ph').onclick=e=>{const b=e.target.closest('button');if(b)chatSend(b.dataset.p)};
  const f=d.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();const i=f.querySelector('input');if(chatSend(i.value))i.value='';i.focus()};
  d.querySelector('.grc-list').onclick=e=>{const b=e.target.closest('.who');if(b)menu(b.dataset.pid,b)};
}
function chatClose(){document.getElementById('grcPan')?.remove();document.querySelector('.grc-menu')?.remove()}
let lastC=0;
function chatSend(x){x=cleanTx(x);if(!x)return false;if(C.online&&C.online()&&!PHR.includes(x))return false;
  if(Date.now()-lastC<1200){C.toast&&C.toast('Slow down a little');return false}lastC=Date.now();C.chatSend(x,(hubUser()||{}).name||null);return true}
/* host: check a message before relaying it */
function chatCheck(pid,x,u){x=cleanTx(x);if(!x)return null;if(C.online&&C.online()&&!PHR.includes(x))return null;
  const now=Date.now(),r=crl[pid]||(crl[pid]={t:0,n:[]});if(now-r.t<1000)return null;r.n=r.n.filter(t=>now-t<20000);if(r.n.length>=8)return null;r.t=now;r.n.push(now);
  u=String(u||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,12)||null;return{pid,x:mask(x),u}}
/* every phone: a checked message arrives */
function chatAdd(m){
  if(!C||!m||!m.x)return;syncRoom();const me=C.me();
  LOG.push({pid:m.pid,n:C.name(m.pid),x:mask(String(m.x).slice(0,120)),u:m.u||null,t:Date.now()});if(LOG.length>80)LOG.shift();
  if(muted.has(m.pid))return;
  const pn=document.getElementById('grcPan');
  if(pn){pn.querySelector('.grc-list').innerHTML=rows();listEnd()}
  else if(m.pid!==me){unread++;badge();if(C.active()){const A=pt(m.pid);label('grx-bub',`<small>${H(C.name(m.pid))}</small>${H(mask(m.x))}`,clampX(A.x),clampY(A.y<innerHeight/2?A.y+A.h/2+6:A.y-A.h/2-56),3000);try{C.tone&&C.tone(990,.06,'sine',.04)}catch{}}}
}
function sys(x){LOG.push({sys:1,x});const pn=document.getElementById('grcPan');if(pn){pn.querySelector('.grc-list').innerHTML=rows();listEnd()}}
function menu(pid,el){
  document.querySelector('.grc-menu')?.remove();if(pid===C.me())return;
  const last=[...LOG].reverse().find(m=>m.pid===pid),u=last&&last.u,me=hubUser(),canBlock=!!(u&&me&&me.code&&me.name&&me.name.toLowerCase()!==u.toLowerCase()&&C.api&&C.api());
  const d=document.createElement('div');d.className='grc-menu';
  d.innerHTML=`<button data-a="mute">${muted.has(pid)?'Unmute':'Mute'} ${H(C.name(pid))}</button><button data-a="report" class="bad">Report</button>${canBlock?`<button data-a="block" class="bad">Block @${H(u)}</button>`:''}`;
  document.body.appendChild(d);const r=el.getBoundingClientRect();d.style.left=Math.min(innerWidth-170,Math.max(8,r.left))+'px';d.style.top=Math.max(8,r.top-d.offsetHeight-6)+'px';
  d.onclick=async e=>{const b=e.target.closest('button');if(!b)return;d.remove();const nm=C.name(pid);
    if(b.dataset.a==='mute'){if(muted.has(pid)){muted.delete(pid);sys(`You unmuted ${nm}`)}else{muted.add(pid);sys(`You muted ${nm}. Only you can’t see them.`)}}
    if(b.dataset.a==='report'){const api=C.api&&C.api(),msgs=LOG.filter(m=>!m.sys).slice(-20).map(m=>({n:m.n,x:m.x}));
      if(api)try{await fetch(api+'/report',{method:'POST',body:JSON.stringify({game:C.game,room:C.room&&C.room(),who:nm,whoU:u||null,by:C.name(C.me()),byU:me&&me.name||null,msgs})})}catch{}
      muted.add(pid);sys(`Reported ${nm} and muted them. Thanks for telling us.`)}
    if(b.dataset.a==='block'){try{const r=await fetch(C.api()+'/friends/block',{method:'POST',body:JSON.stringify({code:me.code,name:u})});
        if(r.ok){muted.add(pid);sys(`Blocked @${u}. They can’t add or invite you, and you won’t see their messages.`)}else C.toast&&C.toast('Couldn’t block right now')}catch{C.toast&&C.toast('Couldn’t block right now')}}
  };
}
return{init,show,check,moment,prompt,close,EMO,PHR,always:false,chatAdd,chatCheck,chatOpen,chatClose,mask,get log(){return LOG}};
})();
window.__grx=GRX;
/*GRX:END*/
