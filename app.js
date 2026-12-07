// Luminda - multilingual AI assistant (Pi app). Set SANDBOX=true while testing on Testnet.
// Sandbox when opened directly or via sandbox.minepi.com; production when framed by the registered pinet.com app URL.
const anc = (location.ancestorOrigins && location.ancestorOrigins.length ? Array.from(location.ancestorOrigins).join(" ") : "") + " " + (document.referrer||"");
const SANDBOX = !/pinet\.com/i.test(anc);
const hasPi = typeof Pi !== "undefined"; try { if (hasPi) Pi.init({version:"2.0", sandbox:SANDBOX}); } catch(e) {}
const $ = s => document.querySelector(s);
const FREE_PER_DAY = 50;
const L = {
 ar:{n:"العربية",dir:"rtl",ph:"اكتب رسالتك...",hi:"أهلاً! أنا لوميندا. أكتب، أترجم، أجيب عن أسئلتك وأقترح أفكاراً. كيف أساعدك؟",q:"رسائل مجانية اليوم:",err:"حدث خطأ، حاول مرة أخرى.",lim:"انتهت الرسائل المجانية اليوم.",auth:"افتح التطبيق في متصفح Pi وسجّل الدخول عبر Pi للدردشة. بطاقات المساعدة متاحة دائماً.",busy:"الخدمة مشغولة اليوم، حاول غداً.",cards:"مساعدة سريعة"},
 en:{n:"English",dir:"ltr",ph:"Type your message...",hi:"Hi! I'm Luminda. I write, translate, answer questions and brainstorm ideas. How can I help?",q:"Free messages today:",err:"Something went wrong, please try again.",lim:"You used today's free messages.",auth:"Open this app in Pi Browser and sign in with Pi to chat. The help cards always work.",busy:"The service is at capacity today, please try tomorrow.",cards:"Quick help"},
 zh:{n:"中文",dir:"ltr",ph:"请输入消息...",hi:"你好!我是 Luminda。我可以写作、翻译、回答问题和提供创意。有什么可以帮你?",q:"今日剩余免费消息:",err:"出错了,请重试。",lim:"今天的免费消息已用完。",auth:"请在 Pi Browser 中打开本应用并使用 Pi 登录后再聊天。帮助卡片始终可用。",busy:"今天服务已满载,请明天再试。",cards:"快速帮助"},
 it:{n:"Italiano",dir:"ltr",ph:"Scrivi il tuo messaggio...",hi:"Ciao! Sono Luminda. Scrivo, traduco, rispondo alle domande e propongo idee. Come posso aiutarti?",q:"Messaggi gratuiti oggi:",err:"Qualcosa è andato storto, riprova.",lim:"Hai finito i messaggi gratuiti di oggi.",auth:"Apri l'app in Pi Browser e accedi con Pi per chattare. Le schede di aiuto funzionano sempre.",busy:"Servizio al limite oggi, riprova domani.",cards:"Aiuto rapido"},
 fr:{n:"Français",dir:"ltr",ph:"Écrivez votre message...",hi:"Bonjour ! Je suis Luminda. J'écris, je traduis, je réponds aux questions et je propose des idées. Comment puis-je aider ?",q:"Messages gratuits aujourd'hui :",err:"Une erreur est survenue, réessayez.",lim:"Vous avez utilisé vos messages gratuits du jour.",auth:"Ouvrez l'app dans Pi Browser et connectez-vous avec Pi pour discuter. Les fiches d'aide fonctionnent toujours.",busy:"Service complet aujourd'hui, réessayez demain.",cards:"Aide rapide"},
 de:{n:"Deutsch",dir:"ltr",ph:"Nachricht eingeben...",hi:"Hallo! Ich bin Luminda. Ich schreibe, übersetze, beantworte Fragen und sammle Ideen. Wie kann ich helfen?",q:"Kostenlose Nachrichten heute:",err:"Etwas ist schiefgelaufen, bitte erneut versuchen.",lim:"Die kostenlosen Nachrichten für heute sind aufgebraucht.",auth:"Öffne die App im Pi Browser und melde dich mit Pi an, um zu chatten. Die Hilfekarten funktionieren immer.",busy:"Der Dienst ist heute ausgelastet, bitte morgen erneut versuchen.",cards:"Schnellhilfe"},
 fa:{n:"فارسی",dir:"rtl",ph:"پیام خود را بنویسید...",hi:"سلام! من لومیندا هستم. می‌نویسم، ترجمه می‌کنم، به سوال‌ها پاسخ می‌دهم و ایده می‌دهم. چطور کمک کنم؟",q:"پیام رایگان امروز:",err:"خطایی رخ داد، دوباره تلاش کنید.",lim:"پیام‌های رایگان امروز تمام شد.",auth:"برنامه را در Pi Browser باز کنید و با Pi وارد شوید. کارت‌های راهنما همیشه کار می‌کنند.",busy:"سرویس امروز پر است، فردا دوباره تلاش کنید.",cards:"راهنمای سریع"}
};
let lang = localStorage.getItem("lang") || ({ar:1,zh:1,it:1,fr:1,de:1,fa:1}[(navigator.language||"en").slice(0,2)] ? (navigator.language||"en").slice(0,2) : "en");
let hist = [], user = null, token = null, welcomeEl = null;
const day = () => new Date().toISOString().slice(0,10);
const used = () => { const u = JSON.parse(localStorage.getItem("used2")||"{}"); return u.d===day() ? u.n : 0; };
const setUsed = n => localStorage.setItem("used2", JSON.stringify({d:day(), n}));
function add(role, text){ const d=document.createElement("div"); d.className="m "+(role==="user"?"u":"a"); d.textContent=text; $("#chat").appendChild(d); $("#chat").scrollTop=1e9; return d; }
let ui = function(){ const t=L[lang]; document.documentElement.lang=lang; document.documentElement.dir=t.dir; $("#inp").placeholder=t.ph; $("#quota").textContent=t.q+" "+Math.max(0,FREE_PER_DAY-used()); };
$("#lang").innerHTML = Object.keys(L).map(k=>`<option value="${k}">${L[k].n}</option>`).join(""); $("#lang").value = lang;
$("#lang").onchange = e => { lang=e.target.value; localStorage.setItem("lang",lang); ui(); if(welcomeEl && !hist.length) welcomeEl.textContent=L[lang].hi; };
async function login(){ if(!hasPi) return; try{ const a=await Promise.race([Pi.authenticate(["username"],p=>{}),new Promise((_,r)=>setTimeout(r,8000))]); user=a.user; token=a.accessToken; $("#user").textContent="👤 "+user.username; }catch(e){} }
async function send(){
 const t=L[lang], inp=$("#inp"), text=inp.value.trim(); if(!text) return;
 if(used()>=FREE_PER_DAY){ add("assistant", t.lim); return; }
 if(hasPi && !token){ await login(); }
 if(hasPi && !token){ add("assistant", t.auth); return; }
 const before = used();
 inp.value=""; add("user", text); hist.push({role:"user",content:text}); setUsed(before+1); ui();
 const w = add("assistant","…");
 try{ const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},body:JSON.stringify({messages:hist,lang})}); const j=await r.json();
  if(r.status===401){ w.textContent=t.auth; hist.pop(); setUsed(before); ui(); token=null; return; } if(r.status===503){ w.textContent=t.busy; hist.pop(); setUsed(before); ui(); return; } if(r.status===429){ w.textContent=t.lim; hist.pop(); return; } if(!r.ok||j.error) throw 0; if(typeof j.left==="number"){ setUsed(FREE_PER_DAY-j.left); ui(); } w.textContent=j.text; hist.push({role:"assistant",content:j.text}); }
 catch(e){ w.textContent=t.err; hist.pop(); setUsed(before); ui(); }
}
$("#send").onclick=send; $("#inp").addEventListener("keydown",e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();} });
const cl = () => (CARDS.kyc.title[lang] ? lang : "en");
function drawCards(){ const c=$("#cards"); c.innerHTML=""; Object.keys(CARDS).forEach(k=>{ const b=document.createElement("button"); b.textContent=CARDS[k].title[cl()]; b.onclick=()=>{ add("user",CARDS[k].title[cl()]); add("assistant",CARDS[k].body[cl()]+"\n\n"+(CARDS[k].src)); }; c.appendChild(b); }); }
const _ui = ui; ui = function(){ _ui(); drawCards(); };
ui(); welcomeEl = add("assistant", L[lang].hi); login();
