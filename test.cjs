const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const ctx=vm.createContext({URL});vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const cases=[
["https://example.com/a?utm_source=x&id=42&fbclid=y#hi","https://example.com/a?id=42#hi",2],
["https://example.com/a?x=a%20b&x=a+b&UTM_medium=x","https://example.com/a?x=a%20b&x=a+b",1],
["https://example.com/a?%75tm_source=x&q=%2f","https://example.com/a?q=%2f",1],
["https://example.com/a?gclid=abc","https://example.com/a",1],
["https://example.com/a#utm_source=x","https://example.com/a#utm_source=x",0],
["https://example.com:8443/a?ref=x","https://example.com:8443/a?ref=x",0],
["https://example.com/a?x=1&x=2","https://example.com/a?x=1&x=2",0],
["https://example.com/a?utm_unknown=x&igshid=y","https://example.com/a",2]
];let n=0;for(const [input,url,removed] of cases){let x=ctx.transformLink(input);assert.equal(x.url,url);assert.equal(x.removed,removed);n++;}
const tags={source:"email list",medium:"email",campaign:"a&b",content:"hero / image"};assert.equal(ctx.transformLink("https://example.com/?utm_source=old&id=42#top",tags).url,"https://example.com/?id=42&utm_source=email%20list&utm_medium=email&utm_campaign=a%26b&utm_content=hero%20%2F%20image#top");n++;
for(const input of ["javascript:alert(1)","ftp://example.com","https://user:pass@example.com/","https://example.com/?X-Amz-Signature=redacted","https://example.com/?access_token=redacted","https://example.com/?%ZZ=x","https://example.com/a b","https://","https://example.com\\a"]){assert.throws(()=>ctx.transformLink(input));n++;}
assert.throws(()=>ctx.transformLink("https://example.com",{source:"email",medium:"email",campaign:""}));n++;
console.log(n+" tests passed");
