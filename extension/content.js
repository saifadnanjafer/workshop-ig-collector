(()=>{
"use strict";
const api=globalThis.WorkshopCollector;
const t=(key,args)=>chrome.i18n.getMessage(key,args);
const host=document.createElement("div");host.id="workshop-collector-public";
const view=host.attachShadow({mode:"open"});
const css=document.createElement("style");css.textContent=
 ":host{all:initial;font:14px system-ui;color:#111;z-index:2147483647;position:fixed;right:20px;bottom:70px}"+
 "button{font:inherit;border:0;cursor:pointer;color:inherit} .launch{padding:10px 13px;border-radius:999px;background:#fafaf7;color:#161616;box-shadow:0 4px 20px #0004}"+
 "section{width:min(285px,calc(100vw - 40px));box-sizing:border-box;margin-bottom:8px;padding:16px;border-radius:23px;color:#151515;background:#fffc;backdrop-filter:blur(12px);box-shadow:0 10px 36px #0004}"+
 "h2{font-size:16px;margin:0}p{line-height:1.4;margin:9px 0}.controls{display:flex;gap:5px;flex-wrap:wrap}.controls button{background:#16161612;padding:7px 10px;border-radius:10px;transition:background-color .18s}.controls button{position:relative;z-index:0}.controls button::after{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;backdrop-filter:blur(9px);background:linear-gradient(#15151a38,#ffffff26);mask-image:radial-gradient(ellipse,#000 15%,transparent 72%);transition:opacity .19s}.controls button:not(:disabled):hover::after{opacity:.78}"+
 "button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:2px solid #245fae;outline-offset:2px} [hidden]{display:none!important}"+
 "@media(prefers-color-scheme:dark){section{background:#19191bbd;color:#fff}.controls button{background:#fff2}}";
view.append(css);
const el=(name,key,parent)=>{const n=document.createElement(name);if(key)n.textContent=t(key);parent.append(n);return n;};
const panel=el("section",null,view);panel.hidden=true;panel.id="collector-panel";
el("h2","title",panel);el("p","description",panel);
const status=el("p",null,panel);status.setAttribute("role","status");
const controls=el("div",null,panel);controls.className="controls";
const refresh=el("button","refresh",controls), json=el("button","downloadJson",controls), md=el("button","downloadMarkdown",controls);
const launcher=el("button",null,view);launcher.className="launch";launcher.textContent="?";launcher.setAttribute("aria-label",t("open"));launcher.title=t("open");launcher.setAttribute("aria-expanded","false");launcher.setAttribute("aria-controls",panel.id);
let active=null, preview=null, requirePageReload=false;
function setOpen(open){panel.hidden=!open;launcher.setAttribute("aria-expanded",String(open));if(open)scan();}
function updateRoute(){
  const here=location.pathname;
  if(here===active)return;
  if(active!==null)requirePageReload=true; active=here;preview=null;setOpen(false);
  if(api.collection(location.href)){if(!host.isConnected)(document.body||document.documentElement).append(host);}
  else host.remove();
}
function scan(){
  const id=api.collection(location.href);
  if(!id||active!==location.pathname){updateRoute();return;}
  if(requirePageReload){preview=null;status.textContent=t("reloadCollection");json.disabled=md.disabled=true;return;}
  const main=document.querySelector("main,[role=main]");
  const items=api.posts(Array.from(main?.querySelectorAll("a[href]")??[],a=>a.getAttribute("href")));
  preview=api.report(id,items);
  status.textContent=items.length?t("count",String(items.length)):t("empty");
  json.disabled=md.disabled=!items.length;
}
function save(ext,e){
  if(!e.isTrusted||!preview||!api.collection(location.href)||active!==location.pathname)return;
  scan();if(!preview?.items.length)return;
  const body=ext==="json"?JSON.stringify(preview,null,2)+"\n":api.markdown(preview);
  const url=URL.createObjectURL(new Blob([body],{type:ext==="json"?"application/json":"text/markdown"}));
  const a=document.createElement("a");a.href=url;a.download="instagram-saved-"+preview.captured_at.replace(/[:.]/g,"-")+"."+ext;
  a.hidden=true;document.body.append(a);try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
}
launcher.addEventListener("click",e=>{if(e.isTrusted)setOpen(panel.hidden);});
refresh.addEventListener("click",e=>{if(e.isTrusted)scan();});
json.addEventListener("click",e=>save("json",e));md.addEventListener("click",e=>save("md",e));
view.addEventListener("keydown",e=>{if(e.key==="Escape"){setOpen(false);launcher.focus();}});
updateRoute();window.addEventListener("popstate",updateRoute);setInterval(updateRoute,700);
})();
