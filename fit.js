(()=>{const st=document.createElement('style');
st.textContent=`html,body{overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
button.ui[style*="bottom"]{top:auto!important}
#b{width:min(92vw,58dvh)!important}
body>div[style*="z-index: 20"]{overflow:auto;align-items:safe center!important}
@media (max-height:520px){h1,h2{font-size:20px!important;margin:2px!important}p{margin:4px!important}#s{font-size:15px!important;padding:4px 10px!important}#g{width:min(96vw,46dvh)!important}#b{width:min(92vw,52dvh)!important}body>div[style*="z-index: 20"] p{padding:5px!important;font-size:14px}}`;
document.head.appendChild(st);
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.key==' '||e.key.startsWith('Arrow'))e.preventDefault()})})();
