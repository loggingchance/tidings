/* Aggregate page views. No cookies, account identifiers, or referrer. */
(function(){
  "use strict";
  if(location.hostname !== "tidings.vtfbs.com" || !["/","/index.html"].includes(location.pathname)) return;
  if(navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;
  let sent=false;
  function count(){
    if(sent || document.prerendering || document.visibilityState !== "visible") return;
    if(!window.crypto || !window.crypto.getRandomValues) return;
    sent=true;
    const params=new URLSearchParams(location.search);
    const suffix=params.get("counter_qa")==="1"?"-qa":"";
    function post(path){
      const bytes=new Uint8Array(16);
      crypto.getRandomValues(bytes);
      const event=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
      fetch("https://shuttered-page-counts.steve760060.chatgpt.site/api/count",{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify({path,event})}).catch(()=>{});
    }
    post("/tidings"+suffix);
    // Only a fixed campaign label is counted; no query strings, referrers, or identifiers are transmitted.
    if(params.get("utm_source")==="instagram")post("/tidings-instagram"+suffix);
  }
  document.addEventListener("prerenderingchange",count,{once:true});
  document.addEventListener("visibilitychange",count);
  count();
})();

