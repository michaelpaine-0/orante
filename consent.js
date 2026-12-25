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
      ".oc{position:fixed;left:0;right:0;bottom:0;z-index:40;transform:translateY(100%);padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));display:flex;align-items:center;justify-content:center;gap:10px 18px;flex-wrap:wrap;color:#fff;font:14px/1.4 'EB Garamond',Garamond,'Times New Roman',serif;background:rgba(20,16,12,.72);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);transition:transform .32s cubic-bezier(.2,.9,.3,1)}"+
      ".oc.oc-on{transform:none}.oc p{margin:0;max-width:62ch}.oc a{color:inherit}.oc div{display:flex;gap:8px}"+
      ".oc button{font:inherit;font-size:15px;min-height:44px;padding:0 16px;border-radius:999px;border:0;cursor:pointer;white-space:nowrap;transition:transform 90ms ease-out}.oc button:active{transform:scale(.97)}"+
      ".oc .y{background:#fff;color:#111}.oc .n{background:rgba(255,255,255,.16);color:#fff}"+
      ".ctabar{bottom:var(--oc-h,0px);transition:bottom .32s cubic-bezier(.2,.9,.3,1),transform .24s,opacity .24s}"+
      "@media (prefers-reduced-motion:reduce){.oc,.ctabar{transition:none}}@media (prefers-reduced-transparency:reduce){.oc{background:#1a1612;backdrop-filter:none;-webkit-backdrop-filter:none}}";
    document.head.appendChild(css);
    var b=document.createElement("div");b.className="oc";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookies and privacy");
    b.innerHTML='<p>No cookies, no tracking. Typefaces load from Google Fonts, which sees your IP address. <a href="/legal/privacy.html">Privacy</a></p><div><button class="y" type="button">Accept</button><button class="n" type="button">Essential only</button></div>';
    document.body.appendChild(b);var root=document.documentElement,size=function(){root.style.setProperty("--oc-h",b.offsetHeight+"px")};size();addEventListener("resize",size);requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add("oc-on")})});
    function done(v){try{localStorage.setItem(KEY,v)}catch(e){}if(v==="essential")dropFonts();b.classList.remove("oc-on");removeEventListener("resize",size);root.style.setProperty("--oc-h","0px");setTimeout(function(){b.remove()},340)}
    b.querySelector(".y").addEventListener("click",function(){done("all")});b.querySelector(".n").addEventListener("click",function(){done("essential")});
  }
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
})();
