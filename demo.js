import {key,dt,mais,z,slots,novoId,LOJA0} from './util.js';
const BB=[{id:'rafa',n:'Rafa',e:'Degradê e navalhado',folga:[3],f:'img:b1'},{id:'caio',n:'Caio',e:'Old school e barba',folga:[5],f:'img:b2'},{id:'leo',n:'Léo',e:'Social e cacheado',folga:[],f:'img:b3'}];
const EXS=['degrade','barba','social','plat','cacheado','terapia','degrade'],SELOS=[9,4,7,2,10,1,6,3,8,5,0,2];
const GENTE=['Marcos','Thiago','André','João Pedro','Vitor','Gabriel','Renan','Douglas','Igor','Felipe','Samuel','Wesley'],GX=i=>({nome:GENTE[i],fone:'719000000'+z(i+1)});
export async function abrir(){
 let M={};try{M=JSON.parse(localStorage.getItem('agdemo1'))||{}}catch(e){}
 M={ags:[],up:{},cli:{},cx:[],fotos:{},...M};
 const grava=()=>{try{localStorage.setItem('agdemo1',JSON.stringify(M));return true}catch(e){return false}};
 const L={...LOJA0({plano:'plus',barb:BB,ender:'Rua Exemplo, 123, Centro'}),...M.L};
 const base=LOJA0().serv;let sim=null;const t0=Date.now(),ouv=new Set();
 const aberto=()=>{const n=new Date(),h=L.hor[n.getDay()],m=n.getHours()*60+n.getMinutes();return h.length&&m>=h[0]&&m<h[1]};
 const S={demo:true,L,uid:'eu',
  sim(v){if(v!==undefined)sim=v;if(sim===null)sim=!aberto();return sim},
  agora(){const n=new Date();if(!S.sim())return{k:key(n),m:n.getHours()*60+n.getMinutes()};let d=new Date(),i=0;while(!L.hor[d.getDay()].length&&i++<8)d.setDate(d.getDate()+1);return{k:key(d),m:Math.min(850+((Date.now()-t0)/6e4|0),1439)}}};
 function ex(k){const d=dt(k),w=d.getDay(),h=L.hor[w],o=[],a=S.agora();if(!h.length)return o;BB.forEach((b,i)=>{const lb=L.barb.find(x=>x.id===b.id);if(!lb||lb.folga.includes(w))return;let s=d.getDate()*7+d.getMonth()*5+i*3;
  for(let m=h[0]+(s%2)*30;m<h[1]-30;){const v=base.find(x=>x.id===EXS[s%7]);if((s%3||m===840)&&m+v.d<=h[1]){const c=GX((i*4+d.getDate()+o.length*5)%12),st=k<a.k||(k===a.k&&m+v.d<=a.m)?((m/30+d.getDate()*3)%13===0?'faltou':'fim'):'';o.push({id:'x'+k+b.id+m,ex:1,k,b:b.id,m,d:v.d,s:v.id,sn:v.n,p:v.p,...c,st,sl:slots(b.id,m,v.d)});m+=v.d}else m+=60;s+=[4,5,8][i%3]}});return o}
 const dia=k=>[...ex(k),...M.ags.filter(a=>a.k===k)].map(a=>({...a,...M.up[a.id]})).filter(a=>a.st!=='cancelado');
 const avisa=()=>ouv.forEach(f=>f());
 const cli=()=>{const c={};GENTE.forEach((n,i)=>{const g=GX(i);c[g.fone]={...g,ex:1,t:SELOS[i]}});for(const f in M.cli)c[f]={...c[f],fone:f,...M.cli[f]};return c};
 const soma=(a,n)=>{if(!a.fone||!L.fid.on)return;const c=cli()[a.fone]||{nome:a.nome,t:0};M.cli[a.fone]={nome:c.nome,t:Math.max(0,c.t+n)}};
 const livre=a=>{const o=S.ocup(a.k);if(a.sl.some(x=>o.has(x)))throw Error('ocupado')};
 return Object.assign(S,{
  async mes(){},ocup:k=>new Set(dia(k).flatMap(a=>a.sl)),
  async marcar(a){livre(a);a={...a,id:novoId(),uid:'eu',st:''};M.ags.push(a);grava();avisa();return a},
  async meus(){return M.ags.map(a=>({...a,...M.up[a.id]})).filter(a=>a.uid==='eu')},
  async cancelar(a){M.up[a.id]={...M.up[a.id],st:'cancelado'};grava();avisa()},
  async cartao(f){return cli()[f]||null},
  async entrar(pin){if(pin!=='1234')throw Error('PIN incorreto. Tente de novo.')},async sessao(){return false},async sair(){},
  dia(k,cb){const f=()=>cb(dia(k));ouv.add(f);queueMicrotask(f);return()=>ouv.delete(f)},
  async faixa(a,b){const o=[];for(let k=a;k<=b;k=mais(k,1))o.push(...dia(k));return o},
  async status(a,st,gr){if(st==='fim')soma(a,gr?-L.fid.meta:1);else if(a.st==='fim')soma(a,a.gr?L.fid.meta:-1);M.up[a.id]={...M.up[a.id],st,gr:gr?1:0,...(st==='fim'?{p:a.p}:{})};grava();avisa()},
  async novo(a){livre(a);M.ags.push({...a,id:novoId(),st:''});grava();avisa()},
  async apaga(a){M.up[a.id]={...M.up[a.id],st:'cancelado'};grava();avisa()},
  async clientes(){return Object.values(cli())},async cliente(f,o){M.cli[f]=o;grava()},
  async caixa(a,b){return M.cx.filter(x=>x.k>=a&&x.k<=b)},async lanca(x){M.cx.push({...x,id:novoId()});grava()},async rmlanca(i){M.cx=M.cx.filter(x=>x.id!==i);grava()},
  async salva(o){Object.assign(L,o);M.L={...M.L,...o};grava()},
  async foto(i){return M.fotos[i]||''},async poeFoto(i,d){M.fotos[i]=d;if(!grava()){delete M.fotos[i];grava();throw Error('Sem espaço neste aparelho para mais fotos na demonstração.')}}
 })}
