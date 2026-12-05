// usage: node longest.js h-o-07 [more ids]  — print questions whose right answer is the longest option
const fs=require('fs'),vm=require('vm');const ctx={window:{}};vm.createContext(ctx);
const dir=require('path').join(__dirname,'../../medical/bank/');
vm.runInContext(fs.readFileSync(dir+'chapters.js','utf8'),ctx);const M=ctx.window.MEDBANK;ctx.MEDBANK=M;
for(const f of process.argv.slice(2))vm.runInContext(fs.readFileSync(dir+f+'.js','utf8'),ctx);
for(const q of M.questions){const L=q.o.map(x=>x.length);if(L[q.a]===(process.env.MIN?Math.min(...L):Math.max(...L)))console.log(q.id,'a='+q.a,JSON.stringify(q.o))}
