// normalise: move the "Right"-reasoned option to index 1, set a=1
const fs=require('fs');const p=process.argv[2];let src=fs.readFileSync(p,'utf8');
let cap;global.MEDBANK={add:(id,qs,n)=>{cap={id,qs,n}}};eval(src);
let ch=0;
cap.qs.forEach((q,i)=>{const k=q.r.findIndex(t=>/^Right/.test(t));if(k<0)throw 'no Right in '+(i+1);
 if(k!==1){for(const f of ['o','oa','r','ra'])if(q[f]){const t=q[f][k];q[f][k]=q[f][1];q[f][1]=t;}ch++;} q.a=1;});
const esc=v=>JSON.stringify(v);
let out='MEDBANK.add("'+cap.id+'", [\n'+cap.qs.map(q=>'{\n'+Object.keys(q).map(k=>k+': '+esc(q[k])).join(',\n')+'\n}').join(',\n')+'\n], '+cap.n+');\n';
fs.writeFileSync(p,out);console.log('moved',ch);
