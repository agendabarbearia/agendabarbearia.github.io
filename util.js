export const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"'`]/g,c=>'&#'+c.charCodeAt(0)+';'),z=n=>String(n).padStart(2,'0');
export const hm=m=>z(m/60|0)+':'+z(m%60),key=d=>d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate()),dt=k=>{const[a,b,c]=k.split('-');return new Date(a,b-1,c)};
export const mais=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return key(d)};
export const ext=k=>dt(k).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
export const real=x=>(x<0?'-':'')+'R$ '+Math.abs(x).toLocaleString('pt-BR',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2});
export const falta=m=>m<60?m+' min':(m/60|0)+'h'+(m%60?z(m%60):'');
export const zap=t=>String(t).replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,''),okz=f=>/^\d{10,11}$/.test(f);
export const num=t=>{t=String(t).trim().replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');return t===''||isNaN(t)?NaN:+t};
export const slots=(b,m,d)=>{const o=[];for(let i=m;i<m+d;i+=30)o.push(b+'_'+i);return o};
/* conta que recebe: fixa aqui e também nas regras do banco */
export const TAG='vinicash20';
/* não deixa outro site abrir este dentro de uma moldura */
if(self!==top){document.documentElement.style.display='none';try{top.location=location.href}catch(e){}throw Error('moldura')}
export const novoId=()=>Date.now().toString(36)+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>(x%36).toString(36)).join('');
export const PLANOS={basico:{n:'Básico',b:2},pro:{n:'Pro',b:5,tudo:1},plus:{n:'Plus',b:30,tudo:1}};
export const PR={basico:{v:39.9,e:147,d:30,per:'mês'},pro:{v:69.9,e:147,d:30,per:'mês'},plus:{v:699,e:0,d:365,per:'ano'}};
export const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^barbearia\s+(?=\S)/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
export const okSlug=s=>/^[a-z0-9][a-z0-9-]{1,39}$/.test(s)&&!['adm','planos','demo'].includes(s);
export const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
export const SERV0=()=>[
 {id:'degrade',n:'Degradê',p:45,d:60,f:['img:degrade'],t:'Laterais em degradê na máquina e topo na tesoura.'},
 {id:'navalhado',n:'Navalhado com risco',p:50,d:60,f:['img:navalhado'],t:'Lateral baixa, risco e contorno feitos na navalha.'},
 {id:'social',n:'Social',p:40,d:30,f:['img:social'],t:'Lateral baixa e topo penteado para o lado.'},
 {id:'cacheado',n:'Cacheado',p:55,d:60,f:['img:cacheado'],t:'Volume e definição no topo, laterais baixas.'},
 {id:'old',n:'Old school',p:50,d:60,f:['img:slick'],t:'Clássico penteado para trás, com pomada.'},
 {id:'barba',n:'Barba na tesoura',p:35,d:30,f:['img:barba'],t:'Alinhamento, volume e contorno.'},
 {id:'terapia',n:'Barboterapia',p:50,d:30,f:['img:terapia'],t:'Toalha quente, navalha e hidratação.'},
 {id:'plat',n:'Platinado',p:120,d:90,f:[],t:''},{id:'combo',n:'Corte + barba',p:75,d:90,f:[],t:''},{id:'inf',n:'Corte infantil',p:35,d:30,f:[],t:''},{id:'sob',n:'Sobrancelha',p:15,d:30,f:[],t:''}];
export const LOJA0=(o={})=>({nome:'Barbearia Modelo',frase:'Escolha o dia e o horário e veja na hora qual barbeiro está livre.',ender:'',zap:'',insta:'',cor:'#ff5a1f',tema:'preto',logo:'',capa:'img:hero2',casa:'img:casa2',plano:'basico',ativo:true,criado:Date.now(),
 hor:{0:[],1:[],2:[540,1140],3:[540,1140],4:[540,1140],5:[540,1140],6:[540,1020]},serv:SERV0(),barb:[],fid:{on:true,meta:10,pre:'1 corte grátis'},...o});
