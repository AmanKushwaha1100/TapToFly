(()=>{
let FULL=false;
const G={
'Juicy Slash':[()=>over>0,()=>{over=0;lives=1;F=[]},'1 extra life'],
'Star Wings':[()=>state=='over'],
'Bubble Burst':[()=>over,()=>{over=false;moves=5},'5 extra moves',()=>level],
'Arrow Escape':[()=>!hp,()=>{hp=1;show()},'1 extra life',()=>lvl],
'Fruit Memory':[()=>!left],
'Animal Name Rush':[()=>!time,()=>{time=15;next();show()},'15 more seconds'],
'Clue Word':[()=>!hp||won()],
'Marble Sort':[()=>false,0,0,()=>lvl],
'Block Fit':[()=>!swaps&&!B.some((_,i)=>fits(i)),()=>{swaps=1;draw()},'1 piece swap'],
'Gem Merge 2048':[()=>!zaps&&[0,1,2,3].every(d=>!slide(d,g.slice()).moved),()=>{zaps=1;draw()},'1 zap'],
'Portal Snake':[()=>state=='over'],
'Sky Stack':[()=>state=='over',()=>{state='ready';spawn()},'Continue your tower']};
const cfg=G[document.title];if(!cfg)return;
let sdk,adOn=false,muted=false,blocked=false,was=false,lv=null,playing=false,offered=0;
const ctx=[],AC=window.AudioContext;
if(AC)window.AudioContext=class extends AC{constructor(){super();ctx.push(this);if(muted)this.suspend()}};
const sound=()=>ctx.forEach(a=>adOn||muted?a.suspend():a.resume());
const o=document.createElement('div');
o.style.cssText='position:fixed;inset:0;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;justify-content:safe center;gap:12px;background:#000c;color:#fff;font:700 18px sans-serif;overflow:auto';
['pointerdown','pointerup','click'].forEach(n=>o.addEventListener(n,e=>e.stopPropagation()));
document.body.appendChild(o);
addEventListener('keydown',e=>{if(o.style.display!='none'){e.stopImmediatePropagation();e.preventDefault()}},true);
const lock=on=>{o.style.display=on?'flex':'none';window.paused=on};
const ev=n=>{try{sdk&&sdk.game[n]()}catch(e){}};
function toast(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;top:35%;left:50%;transform:translateX(-50%);z-index:31;background:#222;color:#fff;padding:12px 20px;border-radius:12px;font:700 18px sans-serif;pointer-events:none';document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
function ad(type,done){console.log("AD request",type,!!sdk);if(!sdk)return done(false);lock(true);o.textContent='Loading...';let started=false,ended=false;
const end=ok=>{if(ended)return;ended=true;clearTimeout(t);adOn=false;sound();lock(false);done(ok)};
const t=setTimeout(()=>{if(!started)end(false)},15000);
try{sdk.ad.requestAd(type,{adStarted:()=>{console.log("AD started");FULL=true;started=true;adOn=true;sound()},adFinished:()=>end(true),adError:e=>{console.log("AD error",e&&e.code,e&&e.message);if(e&&e.code!="adsDisabled")FULL=true;end(false)}})}catch(e){end(false)}}
function btn(text,fn){const b=document.createElement('button');b.textContent=text;b.style.cssText='border:0;border-radius:30px;padding:12px 24px;width:280px;flex:none;font:700 18px sans-serif;background:#ffd166;color:#222';b.onclick=fn;o.appendChild(b)}
const close=()=>{try{sdk.banner.clearAllBanners()}catch(e){}lock(false)};
function result(offer){if(!sdk)return;lock(true);o.textContent='';
const small=innerHeight<520,w=small?320:300,h=small?100:250,box=document.createElement('div');
box.id='cg-banner';box.style.cssText=`width:${w}px;height:${h}px;flex:none`;o.appendChild(box);
if(offer)btn('▶ Watch ad: '+cfg[2],()=>{close();ad('rewarded',ok=>{if(ok){cfg[1]();was=false;toast('Reward added!')}else toast('No ad right now, try later')})});
btn('Continue',close);
try{Promise.resolve(sdk.banner.requestBanner({id:'cg-banner',width:w,height:h})).catch(()=>{})}catch(e){}}
function finish(lost){if(lost&&!cfg[0]())return;
if(FULL&&lost&&cfg[1]&&!blocked&&Date.now()-offered>180000){offered=Date.now();result(true)}
else ad('midgame',ok=>{if(!ok&&FULL)result(false)})}
setInterval(()=>{if(o.style.display!='none')return;let end,n;try{end=!!cfg[0]();n=cfg[3]?cfg[3]():0}catch(e){return}
const up=lv!==null&&n>lv;lv=n;
if((end&&!was)||up){ev('gameplayStop');playing=false;setTimeout(()=>finish(end),500)}was=end},300);
const begin=()=>{if(sdk&&!playing&&!was&&!window.paused){playing=true;ev('gameplayStart')}};
addEventListener('pointerdown',begin,true);addEventListener('keydown',begin,true);
const sc=document.createElement('script');sc.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';
sc.onload=async()=>{try{const S=window.CrazyGames.SDK;await S.init();if(!['local','crazygames'].includes(S.environment))return;sdk=S;
const set=s=>{muted=!!(s&&s.muteAudio);sound()};set(S.game.settings);S.game.addSettingsChangeListener(set);
blocked=await S.ad.hasAdblock()}catch(e){console.log('SDK',e)}};
document.head.appendChild(sc);
})();
