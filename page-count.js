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
    const bytes=new Uint8Array(16);
    crypto.getRandomValues(bytes);
    const event=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
    const path=new URLSearchParams(location.search).get("counter_qa")==="1"?"/tidings-qa":"/tidings";
    fetch("https://shuttered-page-counts.steve760060.chatgpt.site/api/count",{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify({path,event})}).catch(()=>{});
  }
  document.addEventListener("prerenderingchange",count,{once:true});
  document.addEventListener("visibilitychange",count);
  count();
})();

