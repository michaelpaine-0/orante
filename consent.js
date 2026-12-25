/* Orante notice and choice. Orante sets no cookies. The one choice is whether typefaces load from Google Fonts.
   Choice is kept in this browser only (localStorage "orante-choice": "all" | "essential"). */
(function(){
  var KEY="orante-choice",choice=null;try{choice=localStorage.getItem(KEY)}catch(e){}
  function dropFonts(){document.querySelectorAll('link[href*="fonts.googleapis.com"],link[href*="fonts.gstatic.com"]').forEach(function(l){l.remove()})}
  if(choice==="essential")dropFonts();
  window.oranteChoice=function(){try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
  if(choice)return;
  function show(){
    var css=document.createElement("style");css.textContent=
      ".oc{position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top,0px));z-index:40;width:min(calc(100% - 28px),460px);transform:translate(-50%,-14px) scale(.96);transform-origin:50% 0;opacity:0;padding:16px 18px;border-radius:22px;color:#fff;font:15px/1.45 'EB Garamond',Garamond,'Times New Roman',serif;background:rgba(20,16,12,.55);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);box-shadow:0 14px 40px rgba(0,0,0,.35);transition:transform .32s cubic-bezier(.2,.9,.3,1),opacity .24s ease}"+
      ".oc.in{transform:translate(-50%,0) scale(1);opacity:1}.oc p{margin:0 0 12px}.oc a{color:inherit}.oc div{display:flex;gap:10px;flex-wrap:wrap}"+
      ".oc button{font:inherit;font-size:16px;min-height:44px;padding:0 18px;border-radius:999px;border:0;cursor:pointer;transition:transform 90ms ease-out}.oc button:active{transform:scale(.97)}"+
      ".oc .y{background:#fff;color:#111}.oc .n{background:rgba(255,255,255,.16);color:#fff}"+
      "@media (prefers-reduced-motion:reduce){.oc{transition:opacity .2s ease;transform:translate(-50%,0)}}@media (prefers-reduced-transparency:reduce){.oc{background:#1a1612;backdrop-filter:none;-webkit-backdrop-filter:none}}";
    document.head.appendChild(css);
    var b=document.createElement("div");b.className="oc";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookies and privacy");
    b.innerHTML='<p>Orante sets no cookies and does no tracking. Typefaces load from Google Fonts, which sees your IP address. Your choice is kept on this device only. <a href="/legal/privacy.html">Privacy</a></p><div><button class="y" type="button">Accept</button><button class="n" type="button">Essential only</button></div>';
    document.body.appendChild(b);requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add("in")})});
    function done(v){try{localStorage.setItem(KEY,v)}catch(e){}if(v==="essential")dropFonts();b.classList.remove("in");setTimeout(function(){b.remove()},260)}
    b.querySelector(".y").addEventListener("click",function(){done("all")});b.querySelector(".n").addEventListener("click",function(){done("essential")});
  }
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
})();
