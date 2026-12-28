import {key,mais,novoId} from './util.js';
const V='https://www.gstatic.com/firebasejs/11.0.0/firebase-';
export const CFG={apiKey:'AIzaSyDQ0ktBPEftY-ny5v3eRhJ5lP2Y9QIvp_Q',authDomain:'agendabarbearia-dd330.firebaseapp.com',projectId:'agendabarbearia-dd330',messagingSenderId:'675029226739',appId:'1:675029226739:web:0b27697426a45176519386'};
let B;
export async function base(){if(B)return B;const[a,u,f]=await Promise.all(['app','auth','firestore'].map(x=>import(V+x+'.js')));
 const app=a.initializeApp(CFG),au=u.getAuth(app),db=f.getFirestore(app);au.languageCode='pt-BR';
 if(location.hostname==='127.0.0.1'){u.connectAuthEmulator(au,'http://127.0.0.1:9099',{disableWarnings:true});f.connectFirestoreEmulator(db,'127.0.0.1',8080)}
 await au.authStateReady();return B={u,f,au,db}}
const ERR={'auth/invalid-credential':'E-mail ou senha incorretos.','auth/wrong-password':'E-mail ou senha incorretos.','auth/user-not-found':'E-mail ou senha incorretos.','auth/invalid-email':'Confira o e-mail.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos.','auth/network-request-failed':'Sem internet. Tente de novo.','auth/popup-blocked':'O navegador bloqueou a janela do Google. Libere pop-ups ou use e-mail e senha.','auth/popup-closed-by-user':'A janela do Google foi fechada antes de terminar.','permission-denied':'Este e-mail não tem acesso a esta barbearia.','unavailable':'Sem internet. Tente de novo.'};
export const erro=e=>ERR[e?.code]||(e?.code?'Não deu certo ('+e.code+'). Tente de novo.':e?.message||'Não deu certo. Tente de novo.');
export const google=async()=>{const{u,au}=await base();await u.signInWithPopup(au,new u.GoogleAuthProvider())};
/* tudo que vem do banco é tratado como suspeito antes de ir para a tela */
const tx=(v,n=200)=>typeof v==='string'?v.slice(0,n):'',nu=v=>Number.isFinite(+v)?+v:0,li0=v=>Array.isArray(v)?v:[],idl=v=>String(v??'').replace(/[^\w-]/g,'').slice(0,40);
export function limpa(L){return{...L,nome:tx(L.nome,60),frase:tx(L.frase),ender:tx(L.ender),insta:tx(L.insta,60),maps:tx(L.maps,600),zap:tx(L.zap,20).replace(/\D/g,''),logo:tx(L.logo,80),capa:tx(L.capa,80),casa:tx(L.casa,80),
 hor:Object.fromEntries([0,1,2,3,4,5,6].map(d=>[d,li0(L.hor?.[d]).map(nu)])),fid:{on:!!L.fid?.on,meta:Math.min(50,Math.max(1,nu(L.fid?.meta)||10)),pre:tx(L.fid?.pre,80)},
 serv:li0(L.serv).slice(0,40).map(s=>({...s,id:idl(s?.id),n:tx(s?.n,60),t:tx(s?.t,300),p:nu(s?.p),d:nu(s?.d)||30,f:li0(s?.f).map(x=>tx(x,80))})),
 barb:li0(L.barb).slice(0,30).map(b=>({...b,id:idl(b?.id),n:tx(b?.n,40),e:tx(b?.e,120),f:tx(b?.f,80),folga:li0(b?.folga)}))}}
export async function abrir(slug){
 const{u,f,au,db}=await base(),R=(...p)=>f.doc(db,'lojas',slug,...p),C=c=>f.collection(db,'lojas',slug,c);
 const s0=await f.getDoc(f.doc(db,'lojas',slug));if(!s0.exists())return null;const L=limpa(s0.data());
 const OC={},tm={},FT={};
 const anon=async()=>{if(!au.currentUser)await u.signInAnonymously(au);return au.currentUser.uid};
 const li=s=>s.docs.map(d=>({...d.data(),id:d.id}));
 const reserva=(t,a,snap,id)=>{const s={...(snap.exists()?snap.data().s:{})};if(a.sl.some(x=>s[x]))throw Error('ocupado');a.sl.forEach(x=>s[x]=1);t.set(R('dias',a.k),{s,u:id})};
 const solta=async(a,fim)=>f.runTransaction(db,async t=>{const d=await t.get(R('dias',a.k)),s={...(d.exists()?d.data().s:{})};a.sl.forEach(x=>delete s[x]);fim(t);t.set(R('dias',a.k),{s,u:a.id})});
 const cria=async(a,id=novoId())=>{await f.runTransaction(db,async t=>{const d=await t.get(R('dias',a.k));reserva(t,a,d,id);t.set(R('ags',id),{...a,ts:f.serverTimestamp()})});delete tm[a.k.slice(0,7)];return{...a,id}};
 const S={L,slug,sim:()=>false,agora(){const n=new Date();return{k:key(n),m:n.getHours()*60+n.getMinutes()}},
  async mes(ym){if(Date.now()-(tm[ym]||0)<20000)return;const q=await f.getDocs(f.query(C('dias'),f.where(f.documentId(),'>=',ym+'-01'),f.where(f.documentId(),'<=',ym+'-31')));for(const k in OC)if(k.startsWith(ym))delete OC[k];q.forEach(d=>OC[d.id]=new Set(Object.keys(d.data().s)));tm[ym]=Date.now()},
  ocup:k=>OC[k]||new Set(),
  async marcar(a){const uid=await anon(),dia=uid+'_'+Math.floor(Date.now()/864e5)+'_',us=new Set((await f.getDocs(f.query(C('ags'),f.where('uid','==',uid)))).docs.map(d=>d.id)),n=[0,1,2,3,4].find(i=>!us.has(dia+i));if(n==null)throw Error('Você já marcou 5 horários hoje. Para marcar mais, fale com a barbearia.');try{return await cria({...a,uid,st:''},dia+n)}catch(e){tm[a.k.slice(0,7)]=0;throw e.code==='permission-denied'?Error('ocupado'):e}},
  async meus(){if(!au.currentUser)return[];return li(await f.getDocs(f.query(C('ags'),f.where('uid','==',au.currentUser.uid)))).filter(a=>!a.bl)},
  async cancelar(a){await solta(a,t=>t.update(R('ags',a.id),{st:'cancelado'}));tm[a.k.slice(0,7)]=0},
  async cartao(n){if(!au.currentUser)return null;try{const d=await f.getDoc(R('clientes',n));return d.exists()?{...d.data(),fone:n}:null}catch(e){return null}},
  async sessao(){const c=au.currentUser;if(!c||c.isAnonymous)return false;try{await c.getIdToken(true);await f.getDocs(f.query(C('ags'),f.limit(1)));return true}catch(e){if(e.code==='permission-denied')return false;throw e}},
  async entrar(m,s){if(m==='google')await google();else await u.signInWithEmailAndPassword(au,m,s);
   if(!au.currentUser.emailVerified){await u.sendEmailVerification(au.currentUser);await u.signOut(au);throw Error('Falta confirmar seu e-mail. Mandamos um link agora: abra, confirme e entre de novo.')}
   if(!await S.sessao()){await u.signOut(au);throw Error('Este e-mail não tem acesso a esta barbearia.')}},
  async primeiro(m){try{const p=crypto.getRandomValues(new Uint32Array(6)).join('-');await u.createUserWithEmailAndPassword(au,m,p);await u.signOut(au)}catch(e){if(e.code!=='auth/email-already-in-use')throw e}await u.sendPasswordResetEmail(au,m)},
  sair:()=>u.signOut(au),
  dia(k,cb,er){return f.onSnapshot(f.query(C('ags'),f.where('k','==',k)),s=>cb(li(s).filter(a=>a.st!=='cancelado')),er)},
  async faixa(a,b){return li(await f.getDocs(f.query(C('ags'),f.where('k','>=',a),f.where('k','<=',b)))).filter(a=>a.st!=='cancelado')},
  async status(a,st,gr){const F=L.fid.on&&L.plano!=='basico'&&a.fone;await f.runTransaction(db,async t=>{const rc=F?R('clientes',a.fone):null,c=rc?await t.get(rc):null,o=c?.exists()?c.data():{nome:a.nome,t:0,uids:[]};
    let n=0;if(st==='fim'&&a.st!=='fim')n=gr?-L.fid.meta:1;else if(st!=='fim'&&a.st==='fim')n=a.gr?L.fid.meta:-1;
    const up={st,gr:gr?1:0};if(st==='fim'){const v=L.serv.find(x=>x.id===a.s);up.p=v?v.p:a.p}t.update(R('ags',a.id),up);
    if(rc&&n)t.set(rc,{nome:o.nome,t:Math.max(0,o.t+n),uids:a.uid&&!o.uids.includes(a.uid)?[...o.uids.slice(-9),a.uid]:o.uids})})},
  novo:a=>cria({...a,uid:'',st:''}),
  apaga:a=>solta(a,t=>a.bl?t.delete(R('ags',a.id)):t.update(R('ags',a.id),{st:'cancelado'})),
  async clientes(){return(await f.getDocs(f.query(C('clientes'),f.limit(1000)))).docs.map(d=>({...d.data(),fone:d.id}))},
  async cliente(n,o){const d=await f.getDoc(R('clientes',n));await f.setDoc(R('clientes',n),{uids:[],...(d.exists()?d.data():{}),...o})},
  async caixa(a,b){return li(await f.getDocs(f.query(C('caixa'),f.where('k','>=',a),f.where('k','<=',b))))},
  lanca:x=>f.setDoc(R('caixa',novoId()),x),rmlanca:i=>f.deleteDoc(R('caixa',i)),
  async salva(o){await f.updateDoc(f.doc(db,'lojas',slug),o);Object.assign(L,o)},
  foto(i){return FT[i]??=f.getDoc(R('fotos',i)).then(d=>d.exists()?d.data().d:'')},
  async poeFoto(i,d){await f.setDoc(R('fotos',i),{d});FT[i]=Promise.resolve(d)}
 };return S}
