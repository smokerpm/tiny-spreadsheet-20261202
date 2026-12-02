import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E=i=>({e:['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#CIRC!','#NAME?'][i]})
const K=v=>v&&typeof v=='object'&&'e'in v
const F=x=>isFinite(x)?x:E(2)
const $n=v=>typeof v=='number',$s=v=>typeof v=='string',$b=v=>typeof v=='boolean'
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function P(s){const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);let i=0
const o=v=>t[i]?.[5]===v
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5][0]))a=['b',t[i++][5],a,n()];return a}
const q=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')]
if(e[3]){const p=e[3].replaceAll('$','').split(':'),a=C(p[0]),c=C(p[1]||p[0]);return p[1]?['g',a[0],a[1],c[0],c[1]]:['r',a[0],a[1]]}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(A());i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w]}
const y=A();i++;return y}
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:q()
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a}
let A=p;for(const x of['^','*/','+-','&','<=>'])A=b(A,x)
return A()}
const H=Date.UTC(1899,11,30)
function W(x){const M=new Map(),R=[];let X
for(const l of x.split('\n'))if(l){const[r,s]=l.split('\t'),[c,w]=C(r),v={c,r:w};if(s[0]==='='){v.a=P(s.slice(1));R.push([r,c,w])}else v.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(w*32+c,v)}
const S=[...M.values()].filter(v=>v.a),d=new Map()
const N=(n,a,b)=>{const k=n[0];if(k==='r')a.push(n);else if(k==='g')b.push(n);else if(k==='f')for(const e of n[2])N(e,a,b);else if(k==='b'||k==='u')N(n[2],a,b),k==='b'&&N(n[3],a,b);else if(k==='p')N(n[1],a,b)}
for(const f of S){const a=[],b=[];N(f.a,a,b);const o=new Set();for(const s of a){const g=M.get(s[2]*32+s[1]);g?.a&&o.add(g)}for(const q of b)for(const g of S)if(!(g.c<q[1]||g.c>q[3]||g.r<q[2]||g.r>q[4]))o.add(g);d.set(f,o)}
const Z=new Set()
const R3=(t,v,s=new Set([t]))=>{for(const w of d.get(v)){if(w===t)return 1;if(!s.has(w)){s.add(w);if(R3(t,w,s))return 1}}return 0}
for(const f of S)if(R3(f,f))Z.add(f)
const J=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const n=v=>$n(v)?v:v==null?0:K(v)?v:$b(v)?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:E(0))(J.exec(v))
const t=v=>$s(v)?v:v==null?'':K(v)?v:$b(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15))
const B=v=>$b(v)?v:K(v)?v:v==null?false:$n(v)?v!==0:({TRUE:true,FALSE:false}[v]??E(0))
const Rk=v=>$n(v)?0:$s(v)?1:2
const O=(a,b)=>{a==null&&(a=$n(b)?0:$s(b)?'':false);b==null&&(b=$n(a)?0:$s(a)?'':false);return Rk(a)-Rk(b)||($s(a)?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0)}
const I2=x=>(v=>K(v)?v:Math.trunc(v))(n(e(x)))
const V=(c,r)=>{const x=M.get(r*32+c);return x==null?null:!x.a?x.v:Z.has(x)?E(5):x.v??=e(x.a)??0}
const Q=a=>a[0]==='g'?[a[1],a[2],a[3],a[4]]:a[0]==='r'?[a[1],a[2],a[1],a[2]]:E(0)
const A2=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
const N2=a=>{const o=[];for(const x of a){const q=Q(x);if(!K(q)){for(const v of A2(q)){if(K(v))return v;$n(v)&&o.push(v)}}else{const v=n(e(x));if(K(v))return v;o.push(v)}}return o}
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||K(x)||K(v)||Rk(x)!==Rk(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const Ac=(a,l,h)=>a.length>=l&&a.length<=h
const Sd=(a,l)=>{if(!Ac(a,1,2))return E(0);const s=t(e(a[0]));if(K(s))return s;const y=a.length===2?I2(a[1]):1;if(K(y))return y;if(y<0)return E(0);return l?s.slice(0,y):y===0?'':s.slice(-y)}
const Pt=(a,k)=>{if(!Ac(a,1,1))return E(0);let y=n(e(a[0]));if(K(y))return y;y-=y%1;if(y<61||y>2958465)return E(2);const d=new Date(H+y*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const f={
SUM:a=>(X=N2(a),K(X)?X:F(X.reduce((s,y)=>s+y,0))),
AVERAGE:a=>(X=N2(a),K(X)?X:X.length?F(X.reduce((s,y)=>s+y,0)/X.length):E(1)),
MIN:a=>(X=N2(a),K(X)?X:X.length?Math.min(...X):0),
MAX:a=>(X=N2(a),K(X)?X:X.length?Math.max(...X):0),
COUNT:a=>{let s=0;for(const x of a){const q=Q(x);if(!K(q))s+=A2(q).filter($n).length;else{const v=e(x);s+=$n(v)||$b(v)||$s(v)&&!K(n(v))?1:0}}return s},
IF:a=>{if(!Ac(a,2,3))return E(0);const c=B(e(a[0]));if(K(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(!Ac(a,3,4))return E(0);const v=e(a[0]);if(K(v))return v;if(v==null)return E(3);const q=Q(a[1]);if(K(q))return q;const c=I2(a[2]);if(K(c))return c;const p=a.length===4?B(e(a[3])):true;if(K(p))return p;if(c<1)return E(0);if(c>q[2]-q[0]+1)return E(4);const k=Lk(v,A2([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(3):V(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!Ac(a,2,3))return E(0);const q=Q(a[0]);if(K(q))return q;let r=I2(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=I2(a[2]);if(K(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(4);return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!Ac(a,2,3))return E(0);const v=e(a[0]);if(K(v))return v;if(v==null)return E(3);const q=Q(a[1]);if(K(q))return q;let t=1;if(a.length===3){t=I2(a[2]);if(K(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(3);const k=Lk(v,A2(q),t);return k<0?E(3):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of !K(q)?A2(q):[e(x)]){const y=t(v);if(K(y))return y;s+=y}}return s},
LEFT:a=>Sd(a,true),RIGHT:a=>Sd(a,false),
LEN:a=>{if(!Ac(a,1,1))return E(0);const s=t(e(a[0]));return K(s)?s:s.length},
DATE:a=>{if(!Ac(a,3,3))return E(0);const p=a.map(I2),e1=p.find(K);if(e1)return e1;const[y,m,d]=p;if(y<1900||y>9999)return E(2);const s=(Date.UTC(y,m-1,d)-H)/864e5;return s<61||s>2958465?E(2):s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)}
function e(w){switch(w[0]){
case'l':return w[1]
case'r':return V(w[1],w[2])
case'g':return E(0)
case'n':return E(6)
case'u':{if(w[1]==='+')return e(w[2]);const x=n(e(w[2]));return K(x)?x:-x||0}
case'p':{const x=n(e(w[1]));return K(x)?x:x/100}
case'f':{const g=f[w[1]];return g==null?E(6):g(w[2])}
default:{const a=e(w[2]),b=e(w[3]),o=w[1]
if(o==='&'){const s=t(a);if(K(s))return s;const y=t(b);return K(y)?y:s+y}
if('<=>'.includes(o[0])){if(K(a))return a;if(K(b))return b;const c=O(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=n(a);if(K(x))return x;const y=n(b);if(K(y))return y
const r={'+':x+y,'-':x-y,'*':x*y,'/':y===0?E(1):x/y}[o];if(r!==undefined)return K(r)?r:F(r)
if(x===0&&y===0)return E(2);if(x===0&&y<0)return E(1);const p=x**y;return p!==p?E(2):F(p)}}}
const m=v=>K(v)?v.e:$b(v)?v?'TRUE':'FALSE':$s(v)?JSON.stringify(v):v==null?'0':''+v
return R.map(([r,c,w])=>r+'\t'+m(V(c,w))+'\n').join('')}
for(const d of readdirSync(I)){const o=O+'/'+d;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
