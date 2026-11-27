(function(g){
"use strict";
const allowed = new Set(["www.instagram.com","instagram.com"]);
function parse(raw){
  try{const u=new URL(raw,"https://www.instagram.com/");
    return u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&allowed.has(u.hostname)?u:null;
  }catch(_){return null;}
}
function collection(raw){
  const u=parse(raw);
  const m=u?.pathname.match(/^\/[a-z0-9._]+\/saved\/([a-z0-9_-]+)(?:\/([0-9]+))?\/?$/i);
  return m&&m[1].toLowerCase()!=="all-posts"?m[1]+(m[2]?"/"+m[2]:""):null;
}
function posts(values){
  const seen=new Set(),out=[];
  for (const raw of values){
    const u=parse(raw);
    const m=u?.pathname.match(/^\/(?:[a-z0-9._]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]{5,32})\/?$/);
    if(!m||seen.has(m[2]))continue;
    seen.add(m[2]);out.push({shortcode:m[2],type:m[1]==="p"?"post":m[1],url:"https://www.instagram.com/"+m[1]+"/"+m[2]+"/"});
  }
  return out;
}
function report(id,items,capturedAt=new Date().toISOString()){
  return {schema:"workshop-ig-collector.saved.v1",capture_scope:"visible_collection_links",collection:id,captured_at:capturedAt,media_downloaded:false,items};
}
function markdown(r){
  return ["# Instagram Saved collection","", "Collection: "+r.collection,"Captured UTC: "+r.captured_at,"Items: "+r.items.length,"","Metadata only. This does not download media.","",...r.items.map(x=>"- "+x.url),""].join("\n");
}
const api={collection,posts,report,markdown};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else g.WorkshopCollector=api;
})(globalThis);
