const test=require("node:test"),assert=require("node:assert/strict");
const api=require("../extension/collector.js");
test("supports named collections on any account, never All Posts or DMs",()=>{
 const u="https://www.instagram.com";
 assert.equal(api.collection(u+"/demo_account/saved/demo/123/"),"demo/123");
 for(const p of ["/demo_account/saved/","/demo_account/saved/ALL-POSTS/","/direct/t/123/"])assert.equal(api.collection(u+p),null);
 assert.equal(api.collection("https://evil.test/a/saved/demo/"),null);
});
test("filters, canonicalizes and deduplicates links without copying private URL parameters",()=>{
 const a=api.posts(["/reel/AbC12/?next=private","/p/AbC12/","/p/Z9Y87/","https://evil.test/p/XX123/","/direct/t/123"]);
 assert.equal(a.length,2);assert.equal(a[0].url,"https://www.instagram.com/reel/AbC12/");
 const r=api.report("demo",a,"2026-11-27T00:00:00Z");
 assert.equal(r.media_downloaded,false);assert.equal(r.items.length,2);
 assert.doesNotMatch(api.markdown(r),/private|evil/);
});
