
const STAGES=[
{id:"disc",name:"1. Problem discovery",short:"Discovery",weight:2,qs:[
 {q:"How many discovery conversations have you led with people who did not yet know what they wanted?",o:["None","1–2","3–9","10 or more"]},
 {q:"A client says \"we need a dashboard / an AI tool.\" What do you do?",o:["Start listing features","Ask what they want in it","Ask them to walk through the last time the problem happened","Map the whole workflow, find where time or money leaks, and check it with the people doing the work"]},
 {q:"How do you put a number on a client's pain?",o:["I don't","I say it would \"save time\"","I estimate hours × people × cost, sometimes","I always produce a validated figure (hours, cost, or lost revenue) and a business case"]},
 {q:"How do you choose what to solve first?",o:["Build everything they ask for","Pick what is technically interesting","Rank by impact and feasibility","Narrow to one problem with a baseline metric and get the client to agree why it comes first"]}]},
{id:"sol",name:"2. Solution design & proof of concept",short:"Solution & PoC",weight:1,qs:[
 {q:"Scoping documents you have written:",o:["None","A feature list","Phased scope with out-of-scope items","Phased scope with success metrics the client agreed to before we built"]},
 {q:"How fast can you get a demo in front of a client?",o:["Weeks","1–2 weeks","2–4 days","1–2 days, on client-like data, to confirm direction before commitment"]},
 {q:"How do you define \"done\"?",o:["When the code is finished","When the feature list is complete","Against technical metrics","Against a business outcome with a baseline and a target"]},
 {q:"The client asks for extra scope mid-project.",o:["Accept it","Accept it and absorb the pressure","Flag the trade-offs","Offer phased options and show the effect on the date and the metric"]}]},
{id:"del",name:"3. On-time delivery & ownership",short:"Delivery",weight:1,qs:[
 {q:"On your last 3 projects, how many shipped on the date you committed to?",o:["Mostly late","About half","Most","All, with documented sign-off"]},
 {q:"How do you handle risks?",o:["Mention them when the problem is unavoidable","Sometimes mention them","Keep a risk log and report it weekly","Raise them early with mitigation options, before the date is affected"]},
 {q:"Where does your ownership end?",o:["When the code is merged","When it is deployed","After user acceptance testing","After go-live, adoption, and client sign-off on the outcome"]},
 {q:"How do you plan the work?",o:["One big release","Rough sprints","Milestones every 1–2 weeks with demos","Small demoable milestones, with estimates tracked against actuals"]}]},
{id:"com",name:"4. Communication & consultant presence",short:"Communication",weight:1,qs:[
 {q:"English in client-facing calls:",o:["I avoid them","I can follow but struggle to lead","I lead comfortably, with occasional struggles","I run workshops and executive calls with confidence"]},
 {q:"Presenting to senior leaders (VP, CXO):",o:["Never","Once or twice, with notes","Several times, went fine","Regularly; they ask follow-ups and make decisions"]},
 {q:"Explaining technical choices:",o:["I use technical terms","I try analogies","I usually link it to the outcome","I frame it as cost, risk, outcome and trade-off, and non-technical people understand"]},
 {q:"Written client material (proposals, status updates, executive summaries):",o:["Rarely write any","Emails and docs for my team","Client-facing documents with some feedback","Proposals and summaries the client has approved"]}]},
{id:"full",name:"5. Full-stack builder",short:"Full-stack",weight:1,qs:[
 {q:"Backend and APIs:",o:["Haven't built any","Simple ones from tutorials","Designed and built APIs with auth and a database, alone","Production APIs with third-party integrations, queues and background jobs"]},
 {q:"Data and pipelines:",o:["None","Basic SQL","Schema design and an ETL job","Production pipelines with scheduling and monitoring"]},
 {q:"Testing your own work:",o:["Manual only","Some unit tests","Unit, integration and end-to-end tests","Automated tests in CI, so no QA is needed"]},
 {q:"Have you shipped an app alone, from UI to API to database to deployment?",o:["No","A side project, with help","Yes, one project","Yes, several, in production, with clean UI from a component library and no designer"]}]},
{id:"ai",name:"6. Applied AI",short:"Applied AI",weight:1,qs:[
 {q:"LLM features:",o:["Chat use only","Small scripts calling an API","Built features with prompts and structured output","Shipped to production, handling cost, latency and failures"]},
 {q:"Retrieval (RAG):",o:["Concept only","Followed a tutorial","Built it on real documents and tuned chunking and retrieval","Used hybrid search or reranking, and measured it on an eval set"]},
 {q:"Evals:",o:["None","I eyeball outputs","A small test set","An eval set with metrics, re-run whenever the prompt or model changes"]},
 {q:"Agents and tools:",o:["None","A simple tool call","A multi-step agent with tools and guardrails","An agent connected to client systems with permissions, logging and human fallback"]}]}
];
const RESL={
disc:{act:"Interview 5 people about how they do a workflow today (friends, other teams, small businesses). For each, write the steps, the time per step, and one number for the pain.",res:[
 ["The Mom Test (Rob Fitzpatrick)","https://www.momtestbook.com"],
 ["SPIN Selling (Neil Rackham), book search","https://openlibrary.org/search?q=SPIN+Selling+Neil+Rackham"],
 ["Continuous Discovery Habits (Teresa Torres)","https://www.producttalk.org"],
 ["Palantir forward deployed engineer write-ups, search","https://www.google.com/search?q=palantir+forward+deployed+engineer+day+in+the+life"],
 ["Value stream mapping basics, search","https://www.google.com/search?q=value+stream+mapping+basics"]]},
sol:{act:"Write a one-page, three-phase proposal with a success metric for a problem you found, and build a demo for it in 2 days.",res:[
 ["Shape Up (Basecamp, free online)","https://basecamp.com/shapeup"],
 ["Jobs to be Done (Clayton Christensen), search","https://www.google.com/search?q=jobs+to+be+done+framework+christensen"],
 ["Architecture decision records (ADR)","https://adr.github.io"]]},
del:{act:"On your current work, start a risk log and a weekly status note. Record the date you commit to and the date you hit, for every milestone.",res:[
 ["Software Estimation (Steve McConnell), book search","https://openlibrary.org/search?q=Software+Estimation+McConnell"],
 ["RAID log (risks, assumptions, issues, dependencies), search","https://www.google.com/search?q=RAID+log+template+risks+assumptions+issues+dependencies"],
 ["Weekly status format: done, next, risks, decisions needed, search","https://www.google.com/search?q=weekly+project+status+update+template+risks+decisions"]]},
com:{act:"Record a 3-minute video explaining one technical choice to a CFO, ending with cost and outcome. Watch it back and rewrite it until a stranger can repeat your point.",res:[
 ["The Pyramid Principle (Barbara Minto), book search","https://openlibrary.org/search?q=The+Pyramid+Principle+Minto"],
 ["The Trusted Advisor (Maister), book search","https://openlibrary.org/search?q=The+Trusted+Advisor+Maister"],
 ["Crucial Conversations, book search","https://openlibrary.org/search?q=Crucial+Conversations"],
 ["Toastmasters, find a club","https://www.toastmasters.org"]]},
full:{act:"In one weekend, ship a live app with API, database, auth, a component-library UI, tests and CI. Put the URL in your portfolio.",res:[
 ["Next.js documentation","https://nextjs.org/docs"],
 ["FastAPI documentation","https://fastapi.tiangolo.com"],
 ["Playwright end-to-end testing","https://playwright.dev"],
 ["Designing Data-Intensive Applications (Kleppmann)","https://dataintensive.net"],
 ["Docker get started","https://docs.docker.com/get-started/"],
 ["Refactoring UI, design for developers","https://www.refactoringui.com"]]},
ai:{act:"Build RAG over a real document set, write 30 evaluation questions with expected answers, and report hit rate and faithfulness. Then add one tool-calling step.",res:[
 ["Anthropic documentation","https://docs.claude.com"],
 ["Anthropic cookbook (examples)","https://github.com/anthropics/anthropic-cookbook"],
 ["Building effective agents (Anthropic)","https://www.anthropic.com/engineering/building-effective-agents"],
 ["Your AI Product Needs Evals (Hamel Husain)","https://hamel.dev/blog/posts/evals/"],
 ["Patterns for building LLM systems (Eugene Yan)","https://eugeneyan.com/writing/llm-patterns/"],
 ["AI Engineering (Chip Huyen)","https://huyenchip.com/books/"],
 ["Model Context Protocol docs","https://modelcontextprotocol.io"]]}
};
const DOMAINS=["Hospital billing and insurance claims","Retail chain inventory","University admissions","Construction project billing","Motor insurance claims","Road freight and logistics","Manufacturing finance and month-end close","SaaS customer support","IT staffing and recruitment","Hotels and restaurants","Bank loan operations","Telecom field service","Agri-trade and mandi supply","E-commerce returns","Pharma distribution","Property management","Legal and compliance services","Electricity and utility billing","Media and content operations","Government service delivery"];
const SET_SIZE=2; // scenarios per set; "more" adds another set of this size on the same day
const CRIT=[["w","Workflow map"],["q","Discovery questions"],["p","Pain number"],["f","Focus and phase 1"]];
// key, label, hint, tab name. The workflow comes first: understanding it leads to better questions.
const FIELDS=[
 ["w","The workflow, step by step, with minutes","Rebuild the process as numbered steps. Use the given times where you have them, estimate the rest and label them as assumed, and mark where time or money leaks.","Workflow"],
 ["q","Your discovery questions (10 or more)","Now that you know the workflow, what would you ask before proposing anything? Ask as many as you need. Open questions about the past, not leading ones.","Questions"],
 ["p","The pain as a number, with assumptions","Show the formula. Mark which numbers were given and which you assumed. Give a monthly and an annual figure.","Pain number"],
 ["f","The one problem to solve first, why, and the phase 1 success metric","One problem, one metric with a baseline and a target.","Focus"]];
const HABIT={q:"Write every discovery question about the last time it happened (walk me through...), never about the future or opinions.",w:"Number the steps, put minutes on each, and mark the one step where time or money leaks.",p:"Write the formula, label each input as given or assumed, and show both the monthly and the annual figure.",f:"Pick one problem, state why it comes first, and write a phase 1 metric with a baseline and a target."};
/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
function el(t,p,...k){const e=document.createElement(t);if(p)for(const x in p){if(x==="text")e.textContent=p[x];else if(x==="style")e.style.cssText=p[x];else e[x]=p[x]}k.flat().forEach(c=>{if(c!==null&&c!==undefined&&c!==false)e.append(c)});return e}
const clone=o=>JSON.parse(JSON.stringify(o));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const fromYmd=s=>{const a=s.split("-").map(Number);return new Date(a[0],a[1]-1,a[2])};
const fmtD=s=>fromYmd(s).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"});
const fmtDate=t=>new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
const todayStr=()=>ymd(new Date());
const isWeekday=d=>{const x=(d||new Date()).getDay();return x>=1&&x<=5};
function prevWeekday(d){const c=new Date(d.getTime());do{c.setDate(c.getDate()-1)}while(!isWeekday(c));return c}
function nextWeekdayAfter(d){const c=new Date(d.getTime());do{c.setDate(c.getDate()+1)}while(!isWeekday(c));return c}
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function level(p){
 if(p>=85)return{l:"Strong (about level 4)",c:"var(--ok)"};
 if(p>=65)return{l:"Ready (about level 3)",c:"var(--ok)"};
 if(p>=35)return{l:"Developing (about level 2)",c:"var(--mid)"};
 return{l:"Gap (level 0–1)",c:"var(--bad)"};
}
function pctCell(p){const td=el("td",{className:"c",text:p+"%"});td.style.color=level(p).c;td.style.fontWeight="600";return td}
function delta(a,b){const d=a-b;const s=el("span",{className:"d",text:(d>0?"+":"")+d});s.style.color=d>0?"var(--ok)":d<0?"var(--bad)":"var(--mute)";return s}
async function pool(items,n,fn){const out=new Array(items.length);let i=0;await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(i<items.length){const k=i++;try{out[k]={ok:true,v:await fn(items[k],k)}}catch(e){out[k]={ok:false,e}}}}));return out}
async function retry1(fn){try{return await fn()}catch(e){const c=e&&e.code;if(c==="daily_limit"||c==="bad_key"||c==="own_limit"||c==="session_expired"||c==="not_granted"||c==="sampling_disabled"||c==="not_declared"||c==="cancelled"||c==="capability_disabled")throw e;await new Promise(r=>setTimeout(r,2500));return await fn()}}
let samplePromise=null;
function getSample(){if(!samplePromise)samplePromise=claude.use("sample");return samplePromise}
function sampleMsg(e){const c=e&&e.code;
 if(c==="not_granted")return "Scoring and scenario writing are unavailable right now. Try again later.";
 if(c==="daily_limit")return "You have reached today's limit for scenario writing and scoring. Try again tomorrow, or add your own Gemini key in your profile, on the API key tab.";
 if(c==="bad_key")return "Gemini rejected your API key. Check or remove it in your profile, on the API key tab.";
 if(c==="own_limit")return "Your Gemini key has hit its limit. Wait a little, or remove it in your profile to use the shared service.";
 if(c==="busy")return "The AI service is busy right now. Try again in a minute.";
 if(c==="session_expired")return "Your sign-in has expired. Reload the page and sign in again.";
 if(c==="sampling_disabled")return "The scoring service is not available for your account.";
 return "The scoring service did not answer. Try again in a moment."}

/* ---------- state ---------- */
const S={db:null,user:null,me:null,owner:false,canEdit:false,name:"",P:null,view:"",setDoc:null,lastDocs:[],todayLoaded:false,gen:null,genErr:null,scoring:false,scoreErr:null,spare:[],submitting:false,setView:null,historyDate:null,profileTab:"details",team:null,teamUnsub:null,progressSet:false};
const state={a:{}};
const dayPath=id=>"people/"+S.me+"/days/"+id;

async function saveP(mut){
 const ref=S.db.doc("people/"+S.me);
 const snap=await ref.get();
 if(!snap.exists&&snap.metadata&&snap.metadata.fromCache&&!S.P)throw new Error("offline");
 const cur=snap.exists?clone(snap.data()):(S.P?clone(S.P):{uid:S.me,createdAt:Date.now()});
 mut(cur);cur.uid=S.me;
 await ref.set(cur);S.P=cur;return cur;
}
let dayQ=Promise.resolve();
function saveDay(d){const snapshot=clone(d);dayQ=dayQ.catch(()=>{}).then(()=>S.db.doc(dayPath(d.id)).set(snapshot));return dayQ} // a failed save reaches its caller but does not block later ones

/* ---------- progress card and side outline ---------- */
const wide=matchMedia("(min-width:900px)");
wide.addEventListener("change",()=>{$("outline").open=wide.matches});
/* head: {label,count,segs:["done"|"on"|""]}; side: {title,items:[{text,note,done,on,go}]}. A view only draws while it is showing. */
function chrome(view,head,side){
 if(S.view!==view)return;
 const h=$("headcard");h.hidden=!head;
 if(head)h.replaceChildren(el("div",{className:"headrow"},el("span",{text:head.label}),el("span",{text:head.count})),el("div",{className:"segs",ariaHidden:"true"},head.segs.map(c=>el("i",{className:c}))));
 const o=$("outline");
 if(!side)o.hidden=true;
 else{
  if(o.hidden){o.hidden=false;o.open=wide.matches}
  o.querySelector("summary").textContent=side.title;
  o.querySelector("ol").replaceChildren(...side.items.map((it,i)=>el("li",null,el("button",{type:"button",className:(it.on?"on":"")+(it.done?" done":""),ariaCurrent:it.on?"step":"false",onclick:()=>{if(!wide.matches)o.open=false;it.go()}},
   el("span",{className:"num",text:it.done?"\u2713":String(i+1)}),el("span",null,it.text,it.note?el("small",{text:it.note}):null)))));
 }
 $("layout").classList.toggle("withside",!!side);
 $("facts").hidden=true;placeFacts();
}
/* On wide screens the call facts sit beside the question being read; narrower screens keep them inside the question (see .infacts). */
function placeFacts(){
 const box=$("facts"),v=S.setView,d=S.setDoc;
 if(S.view!=="today"||!v||!d||v.id!==d.id||!v.root.isConnected||v.root.getBoundingClientRect().bottom<120){box.hidden=true;return}
 let at=0;d.scenarios.forEach((sc,i)=>{if(v.cards[sc.id].root.getBoundingClientRect().top<innerHeight*.4)at=i});
 const sc=d.scenarios[at],key=d.id+sc.id;
 if(box.dataset.key!==key){
  box.dataset.key=key;$("side").scrollTop=0;
  box.replaceChildren(el("h3",{text:"What you learned in the call"}),el("p",{className:"mute",text:((d.offset||0)+at+1)+". "+sc.name+" (assume you asked)"}),...factsList(sc));
 }
 box.hidden=false;
}
window.addEventListener("scroll",placeFacts,{passive:true});
const factsList=sc=>[el("ul",null,sc.facts.map(x=>el("li",{text:x}))),el("p",{className:"mute",text:"Not everything here is the right focus. Part of the exercise is deciding what matters."})];
/* segments and outline for a list of steps: finished ones are ticked, the first unfinished one is current */
function steps(list){const cur=list.findIndex(x=>!x.done);return list.map((x,i)=>Object.assign(x,{on:i===cur}))}
const segsOf=list=>list.map(x=>x.on?"on":x.done?"done":"");
const goTo=node=>()=>node.scrollIntoView({behavior:"smooth",block:"start"});

/* a block of text with a drawing beside it, and a stat tile with an icon */
const hero=(name,...kids)=>el("div",{className:"hero"},el("div",{className:"herotext"},...kids),ART.draw(name));
const statTile=(icon,value,label)=>el("div",{className:"stat"},ART.icon(icon),el("b",{text:value}),el("span",{className:"mute",text:label}));

/* ---------- boot and routing ---------- */
function bootMsg(t){$("bootmsg").textContent=t;$("v-boot").hidden=false}
async function boot(){
 try{S.user=await claude.use("user");S.db=await claude.use("db")}catch(e){S.user=null;S.db=null}
 if(!S.user||!S.db||typeof S.user.id!=="function"){$("who").textContent="Not signed in.";bootMsg("Sign in to use this app.");return}
 try{S.me=await S.user.id()}catch(e){S.me=null}
 if(!S.me){$("who").textContent="Not signed in.";bootMsg("Sign in to use this app.");return}
 try{S.owner=await S.user.isOwner();S.canEdit=await S.user.canEdit();const m=await S.user.me();S.name=(m&&m.name)||""}catch(e){}
 renderAvatar();
 let timer=setTimeout(()=>bootMsg("Still connecting to your saved data…"),8000);
 try{
  const snap=await S.db.doc("people/"+S.me).get();
  S.P=snap.exists?clone(snap.data()):null;
  if(!S.P){
   try{const old=await S.db.doc("results/"+S.me).get();
    if(old.exists){const att=(old.data().attempts)||[];if(att.length)S.P={uid:S.me,createdAt:Date.now(),assessment:{attempts:att}}}}catch(e){}
  }
 }catch(e){clearTimeout(timer);bootMsg("Could not load your data. Check your connection and reload.");return}
 clearTimeout(timer);
 renderAvatar();
 $("v-boot").hidden=true;
 route();
 startKeyAsk();
}
function assessed(){return !!(S.P&&S.P.assessment&&S.P.assessment.attempts&&S.P.assessment.attempts.length)}
function route(){
 if(!assessed())return show("assess");
 if(!S.P.onboarded)return show("guide");
 show(location.hash==="#profile"?"profile":"today");
}
const ICONS={today:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',progress:'<path d="M4 20V4M4 20h16M8 15l3-4 3 2 5-6"/>',domains:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',team:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M16 5a3.5 3.5 0 0 1 0 6.500M17.500 14.500c2.200.800 3.500 2.700 3.500 5.500"/>'};
function buildNav(){
 const nav=$("nav");
 const ready=assessed()&&!!S.P.onboarded&&S.view!=="assess"; // no menu mid-assessment, so answers are not lost by a stray tap
 renderAvatar();
 nav.hidden=!ready;document.body.classList.toggle("hasnav",ready);
 if(!ready)return;
 const tabs=[["today","Today"],["progress","Progress"],["domains","Domains"]];
 if(S.canEdit)tabs.push(["team","Team"]);
 nav.replaceChildren(...tabs.map(([k,n])=>{
  const b=el("button",{className:S.view===k?"on":"",ariaCurrent:S.view===k?"page":"false",onclick:()=>show(k)});
  b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[k]+'</svg>';
  b.append(n);return b;
 }));
}
function show(v){
 S.view=v;S.historyDate=null;
 syncAddress(v);
 ["assess","guide","today","progress","domains","profile","team"].forEach(k=>$("v-"+k).hidden=(k!==v));
 buildNav();
 chrome(v);
 if(v==="assess")startAssessment();
 if(v==="guide")renderGuide();
 if(v==="today")renderToday();
 if(v==="progress")renderProgress();
 if(v==="domains")renderDomains();
 if(v==="profile")renderProfile();
 if(v==="team"){watchTeam();renderTeam()}
 window.scrollTo({top:0});
}

/* ---------- avatar and its popover menu ---------- */
const profileOf=()=>(S.P&&S.P.profile)||{};
const displayName=()=>profileOf().name||S.name||"";
const safePhoto=p=>typeof p==="string"&&p.startsWith("data:image/jpeg;base64,")?p:""; // only pictures this page made
function faceOf(){
 const src=safePhoto(profileOf().photo);
 return src?el("img",{src,alt:""}):document.createTextNode((displayName()||"?").charAt(0).toUpperCase());
}
/* The streak sits beside the avatar; its popover holds the numbers and the calendar. */
const FLAME='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin:0"><path d="M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 0-3 0-6 2-9.5z"/></svg>';
function renderStreak(){
 const b=$("streak"),ready=assessed()&&!!S.P.onboarded;
 b.hidden=!ready;if(!ready)return;
 const n=streakOf(S.P);
 b.innerHTML=FLAME;b.append(String(n));
 b.title="Your streak";b.setAttribute("aria-label","Your streak: "+n+" working day"+(n===1?"":"s"));
 b.popoverTargetElement=$("streakpop");
 $("streakpop").replaceChildren(el("div",{className:"stats"},
   statTile("flame",String(n),"working-day streak"),
   el("div",{className:"stat"},el("b",{text:String(longestStreak(S.P))}),el("span",{className:"mute",text:"longest streak"}))),
  streakCalendar(S.P));
}
function renderAvatar(){
 renderStreak();
 const av=$("avatar"),pop=$("pop");
 av.hidden=false;av.replaceChildren(faceOf());
 av.className="avatar"+(S.view==="profile"||S.view==="assess"?" on":"");
 av.popoverTargetElement=pop;
 $("who").textContent="Signed in"+(displayName()?" as "+displayName():"")+". Your answers and scores are private to you. The owner sees a summary on the Team tab.";
 const item=(text,fn)=>el("button",{className:"item",text,onclick:()=>{pop.hidePopover();fn()}});
 pop.replaceChildren(
  el("div",{className:"who"},el("div",{className:"pfp"},faceOf()),el("div",null,el("b",{text:profileOf().name||"Your account"}),el("div",{className:"mute",text:S.name}))),
  ...[assessed()&&S.P.onboarded?item("Your profile",()=>{S.profileTab="details";show("profile")}):null,item("Sign out",()=>S.user.signOut())].filter(Boolean));
}
/* Each popover opens under its own button, kept on screen. */
[["pop","avatar"],["streakpop","streak"]].forEach(([p,b])=>$(p).addEventListener("beforetoggle",e=>{
 if(e.newState!=="open")return;
 if(p==="streakpop")renderStreak(); // the date may have changed since the page was drawn
 const r=$(b).getBoundingClientRect(),s=$(p).style;
 s.top=(r.bottom+8)+"px";s.right=Math.max(8,document.documentElement.clientWidth-r.right)+"px";
}));

/* The profile page has its own address (#profile), so reload and the browser's Back button work. */
function syncAddress(v){
 const onProfile=v==="profile"||(v==="assess"&&assessed()&&!!S.P.onboarded);
 if(!onProfile&&v!=="assess"&&v!=="guide")S.lastTab=v;
 if(onProfile&&location.hash!=="#profile")history.pushState({inApp:true},"","#profile");
 else if(!onProfile&&location.hash==="#profile")history.replaceState(null,"",location.pathname+location.search);
}
function leaveProfile(){if(history.state&&history.state.inApp)history.back();else show(S.lastTab||"today")}
window.addEventListener("popstate",()=>{
 if(!assessed()||!S.P.onboarded)return;
 if(location.hash==="#profile")show("profile");
 else if(S.view==="profile"||S.view==="assess")show(S.lastTab||"today");
});

/* ---------- assessment ---------- */
const form=$("form");
const total=STAGES.reduce((s,x)=>s+x.qs.length,0);
function startAssessment(){
 state.a={};$("report").style.display="none";$("report").replaceChildren();
 $("assessintro").textContent=assessed()
  ?"Retake the assessment to see how you have moved. Your earlier results stay saved. About 8 minutes."
  :"Start here. 24 questions, about 8 minutes. Every answer describes something you have actually done, so pick the line that is true today, not the one you hope to be true. After you save your result, you will get a short guide and your first set of practice scenarios.";
 const intro=$("assessintro");
 if(!intro.parentNode.classList.contains("herotext")){const mark=document.createComment("");intro.replaceWith(mark);mark.replaceWith(el("div",{className:"stage"},hero("list",intro)))}
 const back=$("assessback");back.hidden=!(S.P&&S.P.onboarded);back.firstElementChild.onclick=()=>show("profile");
 build();
}
function build(){
 form.innerHTML="";
 STAGES.forEach((st,si)=>{
  const d=document.createElement("div");d.className="stage";
  d.innerHTML=`<h2>${st.name}</h2>`+(st.weight>1?`<p class="mute">The lead skill, so it counts double in your overall score.</p>`:"");
  st.qs.forEach((q,qi)=>{
   const k=si+"_"+qi;
   const w=document.createElement("div");w.className="q";
   w.innerHTML=`<b>${q.q}</b>`;
   q.o.forEach((t,oi)=>{
    const l=document.createElement("label");l.className="opt";
    const i=document.createElement("input");i.type="radio";i.name=k;i.value=oi;
    if(state.a[k]===oi)i.checked=true;
    i.addEventListener("change",()=>{state.a[k]=oi;update()});
    const s=document.createElement("span");s.textContent=t;
    l.append(i,s);w.append(l);
   });
   d.append(w);
  });
  form.append(d);
 });
 update();
}
function update(){
 const n=Object.keys(state.a).length;
 $("go").disabled=n<total;
 const list=steps(STAGES.map((st,si)=>{const got=st.qs.filter((_,qi)=>state.a[si+"_"+qi]!==undefined).length;return{text:st.short,note:got+" of "+st.qs.length+" answered",done:got===st.qs.length,go:goTo(form.children[si])}}));
 chrome("assess",{label:"Skills assessment",count:n+" / "+total,segs:segsOf(list)},{title:"In this assessment",items:list});
}
function scores(){return STAGES.map((st,si)=>{let sum=0;st.qs.forEach((_,qi)=>sum+=state.a[si+"_"+qi]);return Math.round(sum/(st.qs.length*3)*100)})}
function allAnswers(){const out=[];STAGES.forEach((st,si)=>st.qs.forEach((_,qi)=>out.push(state.a[si+"_"+qi])));return out}
function radar(sc){
 const Sz=340,c=Sz/2,R=105,n=STAGES.length;
 const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[c+Math.cos(a)*r,c+Math.sin(a)*r]};
 let g="";
 [35,65,100].forEach(p=>{g+=`<polygon points="${STAGES.map((_,i)=>pt(i,R*p/100).join(",")).join(" ")}" fill="none" stroke="var(--line)" stroke-width="1"${p===65?' stroke-dasharray="4 3"':''}/>`});
 STAGES.forEach((s,i)=>{
  const[x,y]=pt(i,R);g+=`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
  const[lx,ly]=pt(i,R+26);
  const anchor=lx<c-8?"end":lx>c+8?"start":"middle";
  g+=`<text x="${lx}" y="${ly+4}" text-anchor="${anchor}" font-size="12" fill="var(--ink)">${s.short}</text>`;
 });
 g+=`<polygon points="${sc.map((p,i)=>pt(i,R*p/100).join(",")).join(" ")}" fill="var(--acc)" fill-opacity=".25" stroke="var(--acc)" stroke-width="2"/>`;
 sc.forEach((p,i)=>{const[x,y]=pt(i,R*p/100),tip=(STAGES[i].short+"&#10;"+p+"% · "+level(p).l).replace(/& /g,"&amp; ");g+=`<g class="hit" data-tip="${tip}" tabindex="0"><circle cx="${x}" cy="${y}" r="14" fill="transparent"/><circle class="mark" cx="${x}" cy="${y}" r="3.5" fill="var(--acc)"/></g>`});
 return`<svg viewBox="0 0 ${Sz} ${Sz}" width="${Sz}" role="img" aria-label="Radar chart of your six stage scores. Dashed ring marks the ready threshold of 65 percent.">${g}</svg><p class="mute" style="text-align:center">Dashed ring = ready threshold (65%)</p>`;
}
function report(){
 const sc=scores();
 const wsum=STAGES.reduce((s,x)=>s+x.weight,0);
 const overall=Math.round(STAGES.reduce((s,x,i)=>s+x.weight*sc[i],0)/wsum);
 const allReady=sc.every(p=>p>=65), discOK=sc[0]>=85;
 const ol=level(overall);
 let verdict;
 if(allReady&&discOK)verdict="You meet the bar on paper: every stage is at about level 3 or better and discovery is at level 4. The remaining proof is real: one end-to-end client engagement delivered on its committed date with a sign-off.";
 else if(allReady)verdict="Every stage is at about level 3 or better, but discovery is the lead skill and needs to reach level 4. Spend your next effort on live discovery conversations with real prospects.";
 else verdict="Not ready to run FDE engagements alone yet, which is normal at this point. The gaps below are ranked by how far each is from the threshold, and fixing the top two will move you most.";
 let h=`<h2 style="font-size:22px;margin-top:8px">Your report</h2>
 <div class="verdict"><p><b>Overall: ${overall}%</b> <span class="pill" style="background:${ol.c}">${ol.l}</span></p><p style="margin:0">${verdict}</p></div>
 ${radar(sc)}
 <h2 style="margin-top:20px">Score by stage</h2>`;
 STAGES.forEach((st,i)=>{
  const l=level(sc[i]);
  h+=`<div class="row"><div class="n">${st.short}</div><div class="b"><i style="width:${sc[i]}%;background:${l.c}"></i></div><div class="v">${sc[i]}% · ${l.l.split(" (")[0]}</div></div>`;
 });
 h+=`<h2 style="margin-top:22px">What to work on, weakest first</h2><p class="mute">Every stage is listed so you can keep improving. Links marked "search" open a web search, because books have no single official page.</p><div id="plan"></div><div id="copyslot"></div>`;
 h+=`<div class="verdict" id="savebox"><p><b>Save this result</b></p><p class="mute" id="savenote"></p><button id="savebtn">Save and continue</button></div>
 <p><button class="ghost" id="again">Change my answers</button></p>`;
 const r=$("report");r.innerHTML=h;r.style.display="block";
 setupSave(sc,overall);
 $("plan").replaceChildren(buildPlan(sc,allAnswers()));
 $("copyslot").replaceChildren(copyBox(()=>planText(sc,overall,allAnswers())));
 $("again").onclick=()=>{r.style.display="none";window.scrollTo({top:0,behavior:"smooth"})};
 r.scrollIntoView({behavior:"smooth"});
}
$("go").addEventListener("click",report);
function setupSave(sc,overall){
 const note=$("savenote"),btn=$("savebtn");
 note.textContent="Saved privately to your account so you can see your progress over time."+(S.P&&S.P.onboarded?"":" Next you get a short guide to the daily practice.");
 btn.textContent=(S.P&&S.P.onboarded)?"Save this result":"Save and continue";
 btn.onclick=async()=>{
  btn.disabled=true;btn.textContent="Saving…";
  try{
   const a=allAnswers();
   await saveP(p=>{const as=p.assessment=p.assessment||{attempts:[]};as.attempts=(as.attempts||[]).slice(-199).concat([{t:Date.now(),a,s:sc,o:overall}])});
   btn.textContent="Saved";note.textContent="Saved.";
   setTimeout(()=>{if(!S.P.onboarded)return route();S.profileTab="assess";show("profile")},500); // a retake returns to Profile
  }catch(e){btn.disabled=false;btn.textContent="Save and continue";note.textContent="Could not save. Check your connection and that you were invited as a Contributor, then try again."}
 };
}
function stageBase(si){let n=0;for(let i=0;i<si;i++)n+=STAGES[i].qs.length;return n}
function buildPlan(sc,ans){
 const box=el("div");
 sc.map((_,i)=>i).sort((a,b)=>sc[a]-sc[b]).forEach(si=>{
  const st=STAGES[si],r=RESL[st.id],base=stageBase(si);
  const card=el("div",{className:"stage"});
  card.append(el("h2",{text:st.name+" ("+sc[si]+"%)"}),
   el("p",{className:"mute",text:sc[si]>=65?"Above the ready threshold. Aim for level 4 through real client work.":"Below the ready threshold of 65%: a priority gap."}));
  const items=[];
  st.qs.forEach((q,qi)=>{const a=ans[base+qi];if(a<3){
   const li=el("li");
   li.append(el("b",{text:q.q}),el("br"),document.createTextNode("You are at: "+q.o[a]),el("br"),document.createTextNode("Next level: "+q.o[a+1]));
   items.push(li)}});
  if(items.length){card.append(el("p",{style:"margin-bottom:2px",text:"Work on:"}),el("ul",null,items))}
  else card.append(el("p",{text:"Every answer here is at the top level. Keep it up with real engagements."}));
  card.append(el("p",null,el("b",{text:"Do this first: "}),document.createTextNode(r.act)));
  const ul=el("ul");
  r.res.forEach(([t,u])=>ul.append(el("li",null,el("a",{href:u,target:"_blank",rel:"noopener noreferrer",text:t}))));
  card.append(el("p",{style:"margin-bottom:2px"},el("b",{text:"Resources"})),ul);
  box.append(card);
 });
 return box;
}
function planText(sc,overall,ans){
 let t="FDE readiness report\nOverall: "+overall+"% ("+level(overall).l+")\n\n";
 sc.map((_,i)=>i).sort((a,b)=>sc[a]-sc[b]).forEach(si=>{
  const st=STAGES[si],r=RESL[st.id],base=stageBase(si);
  t+=st.name+": "+sc[si]+"% ("+level(sc[si]).l+")\n";
  st.qs.forEach((q,qi)=>{const a=ans[base+qi];if(a<3)t+="  - "+q.q+"\n    Now: "+q.o[a]+"\n    Next: "+q.o[a+1]+"\n"});
  t+="  Do this first: "+r.act+"\n  Resources:\n"+r.res.map(x=>"    - "+x[0]+" "+x[1]).join("\n")+"\n\n";
 });
 return t;
}
function copyBox(getText){
 const wrap=el("div",{style:"margin:12px 0"});
 const msg=el("span",{className:"mute",style:"margin-left:10px"});
 const ta=el("textarea",{readOnly:true,hidden:true,rows:10,style:"width:100%;margin-top:10px;font:13px/1.4 ui-monospace,monospace;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:10px"});
 const btn=el("button",{className:"ghost",text:"Copy report as text"});
 btn.onclick=async()=>{
  const txt=getText();ta.value=txt;
  try{await navigator.clipboard.writeText(txt);msg.textContent="Copied to clipboard.";ta.hidden=true}
  catch(e){ta.hidden=false;ta.focus();ta.select();msg.textContent="Select the text below and press Ctrl+C (Cmd+C on Mac)."}
 };
 wrap.append(btn,msg,ta);return wrap;
}

/* ---------- first-time guide ---------- */
const GUIDE=[
{t:"How each day works",b:()=>[
 el("p",{text:"Each working day you get two client scenarios from two different business domains. Every scenario is a client who names a solution but cannot yet name the problem."}),
 el("ul",null,
  el("li",{text:"Each scenario has four answer tabs: the workflow with minutes, your discovery questions, the pain as a number, and the one problem to solve first. Start with the workflow, because understanding it helps you ask more and better questions."}),
  el("li",{text:"You can submit only when both are answered. If you cannot answer one, mark it as unanswered. It is not scored, and you still get the worked answer to learn from."}),
  el("li",{text:"After you submit, your feedback and score appear straight away and are saved."}),
  el("li",{text:"Want more practice? After you submit, you can generate two more for the same day, as often as your daily limit allows. Your earlier questions and feedback stay on the page, and the day score covers everything you answered that day."}),
  el("li",{text:"If you do not submit today, the same two stay waiting for you. If you submit two days later, the days in between are not counted. The set counts for the day you submit it."}),
  el("li",{text:"No new set is created on Saturday or Sunday. A new set unlocks on the next working day after you submit."}),
  el("li",{text:"Every scenario belongs to a business domain, and the app tracks how well you understand each one over time."}))]},
{t:"How to think",b:()=>[
 el("p",{text:"A client rarely knows the real problem. They tell you the solution they have heard of: an app, a chatbot, a dashboard. Your job is to find the problem behind it and put a number on it."}),
 el("ul",null,
  el("li",{text:"Ask about the last time it happened, not about the future. \"Walk me through the last time you did this\" beats \"What would you like?\""}),
  el("li",{text:"Rebuild the process step by step and ask how long each step takes."}),
  el("li",{text:"Find the leak: the one step where time or money is lost, or where errors cost the most."}),
  el("li",{text:"Turn it into a number: hours or rupees, times how often, times how many people."}),
  el("li",{text:"Choose one problem to fix first and say how you will know it worked."}),
  el("li",{text:"Not every fact matters. Some facts are distractions, and deciding what to ignore is part of the skill."}))]},
{t:"A worked example",b:()=>[
 el("p",{text:"Scenario: a print shop owner says, \"We need an app to track jobs.\" Facts: 120 jobs a month. Preparing a quote by hand takes 25 minutes. About 15% of quotes are redone because specs were missing. Staff cost is about ₹300 an hour. The owner is also thinking about a new website."}),
 el("h3",{text:"1. Workflow with minutes"}),
 el("div",{className:"ex",text:"1. Customer sends specs on WhatsApp: 5 min\n2. Owner copies specs onto paper: 5 min\n3. Price rebuilt in Excel from the rate card each time: 15 min  (LEAK: same work repeated for every quote)\n4. Quote sent back: 0 min\nTotal 25 min. About 15% are redone because specs were missing."}),
 el("h3",{text:"2. Discovery questions"}),
 el("div",{className:"ex",text:"1. Walk me through the last quote you prepared, from the call to sending it.\n2. Where did the details come from, and where did you write them down?\n3. The last time a quote had to be redone, what was missing?\n4. How often does that happen in a month?\n5. Who else touches a quote before the customer gets it?\n6. How long did the last quote take, start to finish?\n7. What have you tried so far to fix this?\n8. Who decides on spending, and what budget is there?"}),
 el("h3",{text:"3. Pain as a number"}),
 el("div",{className:"ex",text:"Quotes: 120 x 25 min = 50 hours a month (given).\nRework: 15% x 120 = 18 quotes x 20 min = 6 hours (20 min is my assumption).\nTotal 56 hours x ₹300 = ₹16,800 a month, about ₹2.0 lakh a year (₹201,600)."}),
 el("h3",{text:"4. One problem and phase 1"}),
 el("div",{className:"ex",text:"Fix quote preparation first. 50 of the 56 hours (89%) are here, and a rate-card template is quick to build. The website is a distraction.\nPhase 1: a quote template with the rate card and a spec checklist.\nMetric: 25 minutes per quote today, target 10 within 4 weeks. Rework 15% today, target 5%."})]},
{t:"How you are scored",b:()=>[
 el("p",{text:"Each box is scored 0 to 4. The scenario total is out of 100. Your day score is the average of the scenarios you answered."}),
 el("ul",null,
  el("li",null,el("b",{text:"Workflow map: "}),document.createTextNode("4 means numbered steps with minutes, the leak clearly marked, and consistent with the facts.")),
  el("li",null,el("b",{text:"Discovery questions: "}),document.createTextNode("4 means 10 or more open questions about specific past events, covering workflow, frequency, cost of errors, who is affected, what was tried, and who decides.")),
  el("li",null,el("b",{text:"Pain number: "}),document.createTextNode("4 means the right formula, given and assumed numbers labeled, monthly and annual figures, and correct arithmetic.")),
  el("li",null,el("b",{text:"Focus and phase 1: "}),document.createTextNode("4 means one problem with a reason, a phase 1 scope, and a metric with a baseline and a target."))),
 el("p",{className:"mute",text:"Unanswered scenarios are not scored, so skipping does not lower your average. Skipping too often means you are not practicing."})]},
{t:"Mistakes to avoid",b:()=>[
 el("ul",null,
  el("li",{text:"Asking \"Would you like a dashboard?\" This leads the client toward your idea."}),
  el("li",{text:"Writing steps with no times. Without minutes you cannot find the leak."}),
  el("li",{text:"Giving a number without the formula, or mixing given facts with your guesses."}),
  el("li",{text:"Choosing everything. Pick one problem and say why it comes first."}),
  el("li",{text:"Treating every fact as important. Some are noise."}),
  el("li",{text:"Forgetting the success metric. Always write a baseline and a target."})),
 el("p",{text:"Ready? Continue to practice, then press the button to generate today's two questions."})]}
];
let guideIdx=0;
function renderGuide(){
 const box=$("v-guide");
 const g=GUIDE[guideIdx];
 const first=!S.P.onboarded;
 const back=el("button",{className:"ghost",text:"Back"});back.hidden=guideIdx===0;back.onclick=()=>{guideIdx--;renderGuide()};
 const last=guideIdx===GUIDE.length-1;
 const next=el("button",{text:last?(first?"Continue to practice":"Back to today's set"):"Next"});
 next.onclick=async()=>{
  if(!last){guideIdx++;renderGuide();window.scrollTo({top:0});return}
  if(first){next.disabled=true;try{await saveP(p=>{p.onboarded=Date.now()})}catch(e){next.disabled=false;next.textContent="Could not save. Try again";return}}
  guideIdx=0;show("today");
 };
 chrome("guide",{label:"How to answer",count:(guideIdx+1)+" / "+GUIDE.length,segs:GUIDE.map((_,i)=>i===guideIdx?"on":i<guideIdx?"done":"")},
  {title:"In this guide",items:GUIDE.map((x,i)=>({text:x.t,on:i===guideIdx,done:i<guideIdx,go:()=>{guideIdx=i;renderGuide();window.scrollTo({top:0})}}))});
 box.replaceChildren(el("div",{className:"stage"},el("h2",{text:(guideIdx+1)+". "+g.t}),g.b()),el("div",{className:"btns"},back,next));
}

/* ---------- daily scenarios ---------- */
function eligible(){
 if(S.P.activeSetId)return false;
 if(!isWeekday())return false;
 if(S.P.lastSubmitDate&&S.P.lastSubmitDate>=todayStr())return false;
 return true;
}
function dayEntry(P,date){return ((P&&P.days)||[]).find(x=>x.date===date)}
function canAddMore(){return !S.P.activeSetId&&isWeekday()&&S.P.lastSubmitDate===todayStr()}
function nextUnlockText(){
 const t=todayStr();
 if(!S.P.activeSetId&&isWeekday()&&!(S.P.lastSubmitDate&&S.P.lastSubmitDate>=t))return "Your next set is ready.";
 const d=nextWeekdayAfter(new Date());
 return "Your next set unlocks on "+fmtD(ymd(d))+(isWeekday()?"":" (no new sets on weekends)")+".";
}
function streakOf(P){
 const set=new Set(((P&&P.days)||[]).map(x=>x.date));
 if(!set.size)return 0;
 let cur=new Date();
 if(!set.has(ymd(cur)))cur=isWeekday(cur)?prevWeekday(cur):cur;
 while(!isWeekday(cur)&&!set.has(ymd(cur)))cur=prevWeekday(cur);
 let n=0;
 while(set.has(ymd(cur))){n++;cur=prevWeekday(cur)}
 return n;
}
function longestStreak(P){
 const ds=[...new Set(((P&&P.days)||[]).map(x=>x.date))].sort();
 let best=0,run=0,prev=null;
 ds.forEach(s=>{
  const d=fromYmd(s);
  run=(prev&&ymd(prevWeekday(d))===prev)?run+1:1;
  prev=s;if(run>best)best=run;
 });
 return best;
}
function streakCalendar(P){
 const done=new Set(((P&&P.days)||[]).map(x=>x.date));
 const now=new Date(),t=ymd(now);
 const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 mon.setDate(mon.getDate()-((mon.getDay()+6)%7)-28);
 const grid=el("div",{style:"display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-width:300px"});
 ["Mon","Tue","Wed","Thu","Fri"].forEach(n=>grid.append(el("div",{className:"mute",style:"text-align:center;font-size:12px",text:n})));
 for(let w=0;w<5;w++)for(let i=0;i<5;i++){
  const c=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+w*7+i),s=ymd(c);
  const cell=el("div",{title:fmtD(s)+(done.has(s)?": counted":""),style:"height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px"});
  const future=s>t;
  cell.textContent=String(c.getDate());
  if(done.has(s)){cell.style.background="var(--ok)";cell.style.color="var(--onok)";cell.style.fontWeight="600"}
  else{cell.style.background=future?"transparent":"var(--line)";cell.style.color="var(--mute)";if(future)cell.style.border="1px dashed var(--line)"}
  if(s===t)cell.style.outline="2px solid var(--acc)";
  grid.append(cell);
 }
 return el("div",null,grid,el("p",{className:"mute",style:"margin-top:6px",text:"Last 5 weeks, working days only. Green = a set counted for that day."}));
}
function pickDomains(){
 const st=S.P.domains||{},last=new Set(S.P.lastDomains||[]);
 const rank=DOMAINS.map(n=>{const d=st[n];const seen=d&&d.n>0;return{n,score:(seen?100+d.sum/d.n:0)+Math.random()*25+(last.has(n)?500:0)}});
 rank.sort((a,b)=>a.score-b.score);
 return rank.slice(0,SET_SIZE).map(x=>x.n);
}
async function genScenario(sample,dom){
 const r=await sample.scenario(dom);
 const s=x=>typeof x==="string"&&x.trim()?x.trim().slice(0,1500):null;
 const facts=Array.isArray(r&&r.facts)?r.facts.map(x=>String(x).slice(0,400)).filter(Boolean).slice(0,8):[];
 const o={name:s(r&&r.name),role:s(r&&r.role),company:s(r&&r.company),opening:s(r&&r.opening),background:s(r&&r.background),workflow:s(r&&r.workflow)};
 if(Object.values(o).some(v=>!v)||facts.length<5)throw Object.assign(new Error("bad scenario"),{code:"invalid_json"});
 o.facts=facts;o.domain=dom;return o;
}
async function startSet(){
 if(S.gen&&S.gen.busy)return;
 if(!eligible()&&!canAddMore()){S.genErr=null;if(S.view==="today")renderToday();return}
 S.gen={busy:true,done:0};S.genErr=null;
 if(S.view==="today")renderToday();
 try{
  const sample=await getSample();
  if(!sample)throw {code:"not_granted"};
  const kept=S.spare,have=kept.map(o=>o.domain);
  const doms=pickDomains().filter(n=>!have.includes(n)).slice(0,SET_SIZE-kept.length);
  S.gen.done=kept.length;
  const res=await pool(doms,3,async dom=>{const o=await retry1(()=>genScenario(sample,dom));S.gen.done++;if(S.view==="today")renderToday();return o});
  const made=kept.concat(res.filter(r=>r.ok).map(r=>r.v));
  S.spare=made; // kept until the set is saved, so a retry only writes what is missing
  const bad=res.find(r=>!r.ok);
  if(bad)throw bad.e;
  const id="s"+Date.now(),prev=dayEntry(S.P,todayStr());
  const offset=prev?prev.answered+prev.skipped:0; // questions already submitted today, so numbering continues
  const d={id,status:"open",createdAt:Date.now(),createdDate:todayStr(),offset,scenarios:made.map((o,i)=>Object.assign({id:"q"+(i+1)},o)),answers:{}};
  await S.db.doc(dayPath(id)).set(d);
  await saveP(p=>{p.activeSetId=id;p.setCount=(p.setCount||0)+1});
  S.setDoc=d;S.setView=null;S.spare=[];
 }catch(e){S.genErr=(e&&e.code)?sampleMsg(e):"Could not create today's set. Try again."}
 S.gen=null;
 if(S.view==="today")renderToday();
}
async function loadToday(){
 try{
  if(S.P.activeSetId){
   const s=await S.db.doc(dayPath(S.P.activeSetId)).get();
   if(s.exists){S.setDoc=clone(s.data());if(S.setDoc.status==="done")S.setDoc.status="scoring"}else{S.setDoc=null;await saveP(p=>{p.activeSetId=null})}
  }else S.setDoc=null;
  if(S.P.lastSetId){
   const e=dayEntry(S.P,S.P.lastSubmitDate),ids=(e&&(e.setIds||[e.setId]))||[S.P.lastSetId];
   const got=await Promise.all(ids.map(id=>S.db.doc(dayPath(id)).get()));
   S.lastDocs=got.filter(x=>x.exists).map(x=>clone(x.data()));
  }
  S.todayLoaded=true;
 }catch(e){S.todayErr=true}
}
function todayHeader(){
 const days=(S.P.days||[]);
 const last7=days.slice(-7).filter(x=>typeof x.score==="number").map(x=>x.score);
 return el("div",{className:"stats"},
  statTile("calendar",String(days.length),"days completed"),
  statTile("target",last7.length?Math.round(mean(last7))+"/100":"-","average, last 7 days"));
}
/* Questions already submitted today stay visible under whatever is happening now (new set, scoring, error). */
function earlier(){
 const d=S.setDoc,docs=S.lastDocs;
 if(!docs.length)return [];
 return (docs[0].countedDate===todayStr()||(d&&d.offset))?[resultView(docs)]:[];
}
async function renderToday(){
 const box=$("v-today");
 if(!S.todayLoaded){box.replaceChildren(el("p",{className:"mute",text:"Loading today's set…"}));await loadToday();if(S.view!=="today")return}
 if(S.todayErr){S.todayErr=false;S.todayLoaded=false;box.replaceChildren(el("p",{text:"Could not load your set."}),el("button",{text:"Try again",onclick:()=>renderToday()}));return}
 chrome("today");
 if(S.setDoc){
  if(S.setDoc.status==="scoring"){renderScoring(box);if(!S.scoring&&!S.scoreErr)runScoring();return}
  return renderSet(box);
 }
 if(S.gen&&S.gen.busy){
  box.replaceChildren(todayHeader(),el("div",{className:"stage"},hero("search",el("h2",{text:canAddMore()?"Creating two more scenarios":"Creating today's two scenarios"}),el("p",{className:"mute",text:"Two new client scenarios are being written from two domains ("+S.gen.done+" of "+SET_SIZE+" ready). This can take up to a minute."}),el("div",{className:"track"},el("div",{className:"fill",style:"width:"+(S.gen.done/SET_SIZE*100)+"%"})))),...earlier());
  return;
 }
 if(S.genErr){
  box.replaceChildren(todayHeader(),el("div",{className:"stage"},el("p",{text:S.genErr}),el("button",{text:"Try again",onclick:()=>{S.genErr=null;startSet()}})),...earlier());
  return;
 }
 renderRest(box);
}
function renderRest(box){
 const nodes=[todayHeader()];
 if(eligible()){
  const first=!S.P.setCount;
  const btn=el("button",{text:"Generate today's 2 questions"});
  btn.onclick=()=>{btn.disabled=true;startSet()};
  nodes.push(el("div",{className:"stage"},hero("chat",el("h2",{text:first?"Ready for your first set":"Today's set"}),
   el("p",{text:"Two new client scenarios from two business domains, for "+fmtD(todayStr())+". They are written when you press the button, which can take up to a minute."}),btn)));
 }else{
  nodes.push(el("div",{className:"verdict"},hero("rest",el("p",null,el("b",{text:S.P.lastSubmitDate===todayStr()?"You have submitted today's set. ":(isWeekday()?"":"It is the weekend. ")}),document.createTextNode(nextUnlockText())))));
  if(canAddMore()){
   const more=el("button",{text:"Generate 2 more for today"});
   more.onclick=()=>{more.disabled=true;startSet()};
   nodes.push(el("div",{className:"stage"},el("h2",{text:"Want more practice?"}),
    el("p",{text:"Get two more scenarios for today. Your earlier questions and feedback stay below, and your day score will include the new ones."}),more));
  }
 }
 if(S.lastDocs.length)nodes.push(resultView(S.lastDocs));
 box.replaceChildren(...nodes);
}
function setComplete(d){return d.scenarios.every(sc=>{const a=d.answers[sc.id]||{};return a.skip||FIELDS.every(([k])=>(a[k]||"").trim())})}
function scStatus(d,sc){
 const a=d.answers[sc.id]||{};
 if(a.skip)return["Marked unanswered","wait"];
 const n=FIELDS.filter(([k])=>(a[k]||"").trim()).length;
 if(n===4)return["Ready","ok"];
 if(n>0)return["In progress ("+n+" of 4)","wait"];
 return["Not started",""];
}
/* Drafts: saved shortly after typing stops, retried until it works, and the browser warns before unsaved text is lost. */
let daySaveT=null,draftRev=0,savedRev=0,retryMs=0;
const unsaved=()=>draftRev!==savedRev;
function draftMsg(t){const v=S.setView;if(v&&(t||v.msg.dataset.draft)){v.msg.textContent=t;v.msg.dataset.draft=t?"1":""}}
function queueDraft(ms){clearTimeout(daySaveT);daySaveT=setTimeout(flushDraft,ms)}
function saveDaySoon(){draftRev++;queueDraft(1200)}
async function flushDraft(){
 clearTimeout(daySaveT);
 const d=S.setDoc;
 if(!unsaved()||!d||d.status!=="open"||S.submitting)return;
 const rev=draftRev;
 try{await saveDay(d);savedRev=Math.max(savedRev,rev);retryMs=0;draftMsg("")}
 catch(e){
  retryMs=Math.min(retryMs*2||2000,30000);
  draftMsg("Your draft is not saved yet. Trying again automatically; keep this page open.");
  queueDraft(retryMs);
 }
}
window.addEventListener("beforeunload",e=>{if(unsaved()){e.preventDefault();e.returnValue=""}});
window.addEventListener("online",flushDraft);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushDraft()});
function renderSet(box){
 const d=S.setDoc;
 if(!S.setView||S.setView.id!==d.id)S.setView=buildSetView(d);
 box.replaceChildren(S.setView.root,...earlier());
 updateSetUI();
}
function buildSetView(d){
 const v={id:d.id,cards:{}};
 v.root=el("div");
 v.head=el("div");
 v.root.append(v.head);
 const how=el("button",{className:"ghost small",text:"How to answer"});how.onclick=()=>{guideIdx=0;show("guide")};
 v.root.append(el("p",null,how));
 d.scenarios.forEach((sc,i)=>{
  const c={ta:{},tabs:{}};
  d.answers[sc.id]=d.answers[sc.id]||{};
  const a=d.answers[sc.id];
  c.root=el("div",{className:"stage"});
  c.badge=el("span",{className:"badge"});
  c.skip=el("button",{type:"button",className:"ghost small"});
  c.skip.onclick=()=>{d.answers[sc.id].skip=!d.answers[sc.id].skip;updateSetUI();saveDaySoon()};
  c.root.append(el("div",{className:"qhead"},el("h2",null,document.createTextNode(((d.offset||0)+i+1)+". "+sc.name+", "+sc.role),c.badge),c.skip),
   el("p",{className:"mute"},el("span",{className:"chip",text:sc.domain}),document.createTextNode("  "+sc.company)),
   el("div",{className:"say",text:"\u201c"+sc.opening+"\u201d"}),
   el("p",{style:"margin:10px 0 2px"},el("b",{text:"About the business"})),el("p",{className:"pre",text:sc.background}),
   el("p",{style:"margin:10px 0 2px"},el("b",{text:"How the business works today (as the client describes it)"})),el("p",{className:"pre",text:sc.workflow}));
  c.root.append(el("details",{className:"infacts"},el("summary",{text:"What you learned in the call (assume you asked)"}),...factsList(sc)));
  c.panel=el("div",{role:"tabpanel"});
  c.next=el("button",{type:"button",className:"small",onclick:()=>{
   pick(c.nextTab);updateSetUI();c.ta[c.tab].focus({preventScroll:true});
   c.next.parentNode.scrollIntoView({behavior:"smooth",block:"nearest"});
  }});
  c.left=el("span",{className:"mute"});
  const pick=k=>{
   c.tab=k;
   FIELDS.forEach(([x])=>{const on=x===k;c.tabs[x].classList.toggle("on",on);c.tabs[x].ariaSelected=String(on)});
   const [,label]=FIELDS.find(f=>f[0]===k);
   c.panel.replaceChildren(el("label",null,el("b",{text:label}),el("br"),c.ta[k]));
  };
  FIELDS.forEach(([k,,hint])=>{
   const ta=el("textarea",{className:"ans",rows:10,placeholder:hint,value:a[k]||""});
   ta.addEventListener("input",()=>{d.answers[sc.id][k]=ta.value;updateSetUI();saveDaySoon()});
   c.ta[k]=ta;
   c.tabs[k]=el("button",{type:"button",className:"tab",role:"tab",onclick:()=>{pick(k);updateSetUI()}});
  });
  c.root.append(el("h3",{text:"Your answer"}),el("div",{className:"ansnav"},el("div",{className:"tabs anstabs",role:"tablist",ariaLabel:"Parts of your answer"},FIELDS.map(([k])=>c.tabs[k])),c.next,c.left),c.panel);
  pick((FIELDS.find(([k])=>!(a[k]||"").trim())||FIELDS[0])[0]); // open the first part still to do
  v.cards[sc.id]=c;v.root.append(c.root);
 });
 v.bar=el("div",{className:"submitbar"});
 v.count=el("span",{className:"mute"});
 v.btn=el("button",{text:"Submit for feedback"});
 v.btn.onclick=submitSet;
 v.msg=el("span",{className:"mute",style:"margin-left:10px"});
 v.bar.append(v.btn,el("span",{style:"margin-left:10px"},v.count),el("div",null,v.msg));
 v.root.append(v.bar);
 return v;
}
function updateSetUI(){
 const d=S.setDoc,v=S.setView;if(!d||!v||v.id!==d.id)return;
 const created=d.createdDate===todayStr()?"today":"from "+fmtD(d.createdDate);
 v.head.replaceChildren(todayHeader(),el("h2",{style:"margin-top:8px",text:(d.offset?"Your extra questions ":"Your set ")+created}),el("p",{className:"mute",text:d.createdDate===todayStr()?"Answer every question, or mark any you cannot answer as unanswered. Then submit to get your feedback.":"This set has been waiting for you. If you submit it today, it counts for today."}));
 let ready=0;
 d.scenarios.forEach(sc=>{
  const c=v.cards[sc.id],a=d.answers[sc.id]||{};
  const [t,cls]=scStatus(d,sc);
  c.badge.textContent=t;c.badge.className="badge "+cls;
  FIELDS.forEach(([k,,,name])=>{
   const full=!!(a[k]||"").trim();
   c.ta[k].disabled=!!a.skip||S.submitting;
   c.tabs[k].textContent=(full?"\u2713 ":"")+name;c.tabs[k].ariaLabel=name+(full?", filled in":", empty");
   c.tabs[k].dataset.tip=name+"\n"+((a[k]||"").trim()||"Nothing written yet.");
   c.tabs[k].dataset.tipFull="";
  });
  // Next points to the next empty tab (wrapping round) so no part is missed; it works once this tab is filled
  const at=FIELDS.findIndex(([k])=>k===c.tab),todo=FIELDS.slice(at+1).concat(FIELDS.slice(0,at)).filter(([k])=>!(a[k]||"").trim());
  const filled=!!(a[c.tab]||"").trim();
  c.next.hidden=!!a.skip||!todo.length;c.next.disabled=S.submitting||!filled;
  if(todo.length){c.nextTab=todo[0][0];c.next.textContent="Next: "+todo[0][3]}
  const left=todo.length+(filled?0:1);
  c.left.hidden=!!a.skip;
  c.left.textContent=!left?"\u2713 All four parts answered":!filled&&todo.length?"Fill in this part to continue":left+(left>1?" parts":" part")+" left to answer";
  c.skip.textContent=a.skip?"Undo":"Mark as unanswered";c.skip.title=a.skip?"I want to answer this question":"";
  c.skip.disabled=S.submitting;
  if(a.skip||FIELDS.every(([k])=>(a[k]||"").trim()))ready++;
 });
 v.count.textContent=ready+" of "+d.scenarios.length+" ready";
 const list=steps(d.scenarios.map(sc=>{const [t,cls]=scStatus(d,sc);const a=d.answers[sc.id]||{};return{text:sc.name,note:t,done:!!a.skip||cls==="ok",go:goTo(v.cards[sc.id].root)}}));
 chrome("today",{label:d.offset?"Extra questions":"Your set",count:ready+" / "+d.scenarios.length+" ready",segs:segsOf(list)},{title:"In this set",items:list});
 v.btn.disabled=ready<d.scenarios.length||S.submitting;
 v.btn.textContent=S.submitting?"Saving…":"Submit for feedback";
}
async function submitSet(){
 const d=S.setDoc,v=S.setView;
 if(!d||S.submitting||!setComplete(d))return;
 S.submitting=true;updateSetUI();clearTimeout(daySaveT);
 d.status="scoring";d.submittedAt=Date.now();d.countedDate=todayStr();d.feedback=d.feedback||{};
 try{await saveDay(d)}catch(e){d.status="open";S.submitting=false;updateSetUI();v.msg.dataset.draft="";v.msg.textContent="Could not submit. Check your connection and try again.";if(unsaved())queueDraft(2000);return}
 savedRev=draftRev;S.submitting=false;S.scoreErr=null;S.setView=null;
 renderToday();
}
function renderScoring(box){
 const d=S.setDoc,n=Object.keys(d.feedback||{}).length,all=d.scenarios.length;
 const nodes=[el("h2",{style:"margin-top:8px",text:"Scoring your answers"}),el("div",{className:"stage center"},ART.draw("search"),
  el("p",{text:S.scoreErr?S.scoreErr:"Your answers are being scored ("+n+" of "+all+" done). Keep this page open. If you close it, scoring picks up where it stopped next time you open the page."}),
  el("div",{className:"track"},el("div",{className:"fill",style:"width:"+(n/all*100)+"%"})))];
 if(S.scoreErr&&!S.scoring)nodes[1].append(el("p",null,el("button",{text:"Try again",onclick:()=>{S.scoreErr=null;runScoring()}})));
 chrome("today",{label:"Scoring",count:n+" / "+all,segs:d.scenarios.map((_,i)=>i<n?"on":"")});
 box.replaceChildren(...nodes,...earlier());
}
async function generateFeedback(sample,sc,ans){
 const skipped=!!ans.skip;
 const r=(await sample.feedback(sc,ans))||{};
 const arr=a=>Array.isArray(a)?a.slice(0,3).map(x=>String(x).slice(0,600)):[];
 const txt=x=>(Array.isArray(x)?x.map(String).join("\n"):typeof x==="string"?x:"").trim().slice(0,3000);
 const m=r.model||{},model={q:txt(m.q),w:txt(m.w),p:txt(m.p),f:txt(m.f)};
 if(FIELDS.some(([k])=>!model[k]))throw Object.assign(new Error("no model answer"),{code:"invalid_json"});
 const base={sid:sc.id,domain:sc.domain,skipped,t:Date.now(),model,next:String(r.next||"").slice(0,600),domainNote:String(r.domainNote||"").slice(0,700)};
 if(skipped)return Object.assign(base,{scores:null,total:null,strengths:[],improve:[]});
 const clamp=x=>Math.max(0,Math.min(4,Math.round(Number(x)||0)));
 const s=r.scores||{};
 const sc4={q:clamp(s.q),w:clamp(s.w),p:clamp(s.p),f:clamp(s.f)};
 return Object.assign(base,{scores:sc4,total:Math.round((sc4.q+sc4.w+sc4.p+sc4.f)/16*100),strengths:arr(r.strengths),improve:arr(r.improve)});
}
async function runScoring(){
 const d=S.setDoc;
 if(!d||S.scoring)return;
 S.scoring=true;S.scoreErr=null;
 try{
  const sample=await getSample();
  if(!sample)throw {code:"not_granted"};
  d.feedback=d.feedback||{};
  const todo=d.scenarios.filter(sc=>!d.feedback[sc.id]);
  const res=await pool(todo,3,async sc=>{
   const f=await retry1(()=>generateFeedback(sample,sc,d.answers[sc.id]||{}));
   d.feedback[sc.id]=f;
   if(S.view==="today")renderScoring($("v-today"));
   return f;
  });
  await saveDay(d).catch(()=>{});
  const bad=res.find(r=>!r.ok);
  if(bad)throw bad.e;
  await finalizeSet(d);
 }catch(e){d.status="scoring";S.scoreErr=((e&&e.code)?sampleMsg(e):"Scoring did not finish.")+" Your answers are saved, and the scores already done are kept."}
 S.scoring=false;
 if(S.view==="today")renderToday();
}
async function finalizeSet(d){
 const fbs=d.scenarios.map(sc=>d.feedback[sc.id]);
 const answered=fbs.filter(f=>!f.skipped);
 d.dayScore=answered.length?Math.round(mean(answered.map(f=>f.total))):null;
 d.answeredCount=answered.length;d.skippedCount=fbs.length-answered.length;
 d.status="done";
 await saveDay(d);
 await saveP(p=>{
  if(p.activeSetId!==d.id)return; // already counted (a retry after a lost reply)
  p.lastSetId=d.id;p.lastSubmitDate=d.countedDate;p.activeSetId=null;
  const doms=d.scenarios.map(s=>s.domain),sum=answered.reduce((t,f)=>t+f.total,0),e=dayEntry(p,d.countedDate);
  if(e){ // extra questions: one entry per day, score is the average of everything answered that day
   const total=(typeof e.sum==="number"?e.sum:(e.score||0)*e.answered)+sum;
   e.setIds=(e.setIds||[e.setId]).concat(d.id);e.sum=total;
   e.answered+=d.answeredCount;e.skipped+=d.skippedCount;
   e.score=e.answered?Math.round(total/e.answered):null;
   p.lastDomains=(p.lastDomains||[]).concat(doms).slice(-10);
  }else{
   p.days=(p.days||[]).concat([{date:d.countedDate,setId:d.id,setIds:[d.id],score:d.dayScore,sum,answered:d.answeredCount,skipped:d.skippedCount}]).slice(-400);
   p.lastDomains=doms;
  }
  p.domains=p.domains||{};
  d.scenarios.forEach(sc=>{
   const f=d.feedback[sc.id];
   const m=p.domains[sc.domain]=p.domains[sc.domain]||{n:0,sum:0,q:0,w:0,p:0,f:0,skipped:0,notes:[]};
   if(f.skipped)m.skipped=(m.skipped||0)+1;
   else{m.n++;m.sum+=f.total;["q","w","p","f"].forEach(k=>m[k]+=f.scores[k])}
   m.last=d.countedDate;
   if(f.domainNote)m.notes=[f.domainNote].concat(m.notes||[]).slice(0,3);
  });
 });
 S.lastDocs=S.lastDocs.length&&S.lastDocs[0].countedDate===d.countedDate?S.lastDocs.concat(d):[d];S.setDoc=null;S.setView=null;
 renderStreak();
}
function acc(title,open,...kids){return el("details",{className:"acc",open:!!open},el("summary",{text:title}),el("div",{className:"accbody"},...kids))}
/* Each part of the answer beside its full-marks version, so the two can be read line for line. */
function compareNode(f,a){
 const col=(cls,title,text)=>el("div",{className:"cmpcol "+cls},el("span",{className:"cmpwho",text:title}),el("p",{className:"pre"+(text?"":" mute"),text:text||"Left blank."}));
 return acc("Your answer vs full marks",false,FIELDS.map(([k,label])=>{
  const v=(f.scores&&f.scores[k])||0;
  return el("section",{className:"cmp"},
   el("h3",null,label,el("span",{className:"cmpscore",text:v+" / 4"})),
   el("div",{className:"cmpgrid"},col("mine","Your answer",(a[k]||"").trim()),col("full","Full marks",f.model[k])));
 }));
}
function fbNode(f,a){
 const compare=a&&!f.skipped&&f.model;
 const box=el("div",{className:"fb"});
 if(f.skipped){
  box.append(el("p",null,el("b",{text:"Marked unanswered. "}),el("span",{className:"mute",text:"Not scored. Here is how to approach it."})));
 }else{
  box.append(el("p",null,el("b",{text:"Feedback: "+f.total+"/100"})));
  CRIT.forEach(([k,n])=>{
   const v=(f.scores&&f.scores[k])||0,r=el("div",{className:"row"});
   const bar=el("i");bar.style.width=(v/4*100)+"%";bar.style.background=level(v/4*100).c;
   r.append(el("div",{className:"n",text:n}),el("div",{className:"b"},bar),el("div",{className:"v",text:v+" / 4"}));box.append(r);
  });
 }
 if(compare)box.append(compareNode(f,a));
 const list=(t,a,open)=>{if(a&&a.length)box.append(acc(t,open,el("ul",null,a.map(x=>el("li",{text:x})))))};
 list("What you did well",f.strengths);list("What to improve",f.improve,true);
 if(f.model&&!compare)box.append(acc("Model answer (full marks)",f.skipped,FIELDS.map(([k,l])=>[el("h3",{text:l}),el("p",{className:"pre",text:f.model[k]})]).flat()));
 if(f.reference)box.append(acc("Reference pain calculation",f.skipped,el("p",{className:"pre",text:f.reference}))); // feedback saved before model answers existed
 if(f.domainNote)box.append(acc("Domain knowledge: "+(f.domain||""),false,el("p",{text:f.domainNote})));
 if(f.next)box.append(acc("Next step",false,el("p",{text:f.next})));
 return box;
}
function resultView(docs){
 const wrap=el("div"),d0=docs[0];
 const fbs=docs.flatMap(d=>Object.values(d.feedback||{})),done=fbs.filter(f=>!f.skipped);
 const sc=done.length?Math.round(mean(done.map(f=>f.total))):null;
 wrap.append(el("h2",{style:"margin-top:18px",text:"Your result for "+fmtD(d0.countedDate||d0.createdDate)}),
  el("div",{className:"verdict"},hero("flag",el("p",null,el("b",{text:sc===null?"No scored answers yet.":"Day score: "+sc+"/100"})),el("p",{className:"mute",text:done.length+" answered, "+(fbs.length-done.length)+" marked unanswered. Saved to your progress."}))));
 let no=0;
 docs.forEach(d=>d.scenarios.forEach(s=>{
  no++;
  const f=d.feedback&&d.feedback[s.id];if(!f)return;
  const card=el("div",{className:"stage"});
  card.append(el("h2",null,document.createTextNode(no+". "+s.name+", "+s.role),el("span",{className:"badge "+(f.skipped?"wait":"ok"),text:f.skipped?"Unanswered":f.total+"/100"})),
   el("p",{className:"mute"},el("span",{className:"chip",text:s.domain}),document.createTextNode("  "+s.company)),
   el("div",{className:"say",text:"\u201c"+s.opening+"\u201d"}));
  card.append(acc("Full scenario",false,el("p",{className:"pre",text:s.background}),el("p",{className:"pre",text:s.workflow}),el("ul",null,s.facts.map(x=>el("li",{text:x})))));
  const a=(d.answers&&d.answers[s.id])||{};
  if(!f.skipped&&!f.model){card.append(acc("Your answer",false,FIELDS.map(([k,l])=>[el("h3",{text:l}),el("p",{className:"pre",text:a[k]||""})]).flat()))}
  card.append(fbNode(f,a));
  wrap.append(card);
 }));
 return wrap;
}

/* ---------- progress ---------- */
/* One bar per skill: latest score, the 65% target, and a tick at the first attempt once there are two. */
function skillChart(att){
 const first=att[0],last=att[att.length-1],many=att.length>1;
 const row=(name,get,cls)=>{
  const v=get(last),was=get(first),diff=v-was;
  const tip=[name,(many?"Latest: ":"Score: ")+v+"% · "+level(v).l,v>=65?(v-65)+" points above the 65% target":(65-v)+" points short of the 65% target"];
  if(many)tip.push("First: "+was+"% on "+fmtDate(first.t)+" ("+(diff>0?"+":"")+diff+")","Recent: "+att.slice(-5).map(a=>get(a)+"%").join(" → "));
  const fill=el("i",{className:"fillbar",style:"width:"+v+"%;background:"+level(v).c});
  const track=el("div",{className:"skilltrack"},fill,el("i",{className:"target"}),many?el("i",{className:"was",style:"left:"+was+"%"}):null);
  const node=el("div",{className:"skill"+(cls||""),tabIndex:0,role:"img",ariaLabel:tip.join(". ")},
   el("span",{className:"skillname",text:name}),track,el("span",{className:"skillval"},el("b",{text:v+"%"}),many&&diff?delta(v,was):null));
  node.dataset.tip=tip.join("\n");
  return node;
 };
 return el("div",{className:"stage skills"},row("Overall",a=>a.o," overall"),STAGES.map((st,k)=>row(st.short,a=>a.s[k])),
  el("p",{className:"mute skillkey",text:"Dashed line = ready target (65%)."+(many?" Black tick = your first attempt.":"")+" Point at a row for details."}));
}
/* ---------- chart tooltip: any element with data-tip, by mouse, touch or keyboard ---------- */
const tip=el("div",{id:"tip",role:"tooltip",hidden:true});
document.body.append(tip);
let tipNode=null,tipTimer=0;
function showTip(node,x,y){
 clearTimeout(tipTimer);
 const full=node.hasAttribute("data-tip-full");
 if(full&&node===tipNode&&!tip.hidden)return; // rebuilding would lose the reader's scroll position
 tipNode=node;tip.classList.toggle("full",full);tip.style.maxHeight="";
 const [head,...rest]=node.dataset.tip.split("\n");
 tip.replaceChildren(el("b",{text:head}),...rest.map(t=>el("div",{text:t})));
 tip.hidden=false;
 if(full){placeFull(node);return}
 if(x===undefined){const r=node.getBoundingClientRect();x=r.left+r.width/2;y=r.top+8}
 const w=tip.offsetWidth,h=tip.offsetHeight,vw=document.documentElement.clientWidth;
 tip.style.left=Math.max(8,Math.min(x-w/2,vw-w-8))+"px";
 tip.style.top=(y-h-14<8?y+18:y-h-14)+"px";
}
/* A whole answer stays put beside its tab, so the pointer can move onto it and scroll. */
function placeFull(node){
 tip.scrollTop=0;
 const r=node.getBoundingClientRect(),vw=document.documentElement.clientWidth,above=r.top-12,below=window.innerHeight-r.bottom-12;
 const down=tip.offsetHeight>above&&below>above;
 tip.style.maxHeight=(down?below:above)+"px";
 tip.style.left=Math.max(8,Math.min(r.left+r.width/2-tip.offsetWidth/2,vw-tip.offsetWidth-8))+"px";
 tip.style.top=(down?r.bottom+4:r.top-4-tip.offsetHeight)+"px";
}
const hideTip=()=>{clearTimeout(tipTimer);tip.hidden=true};
const tipTarget=e=>e.target.closest&&e.target.closest("[data-tip]");
["pointerover","pointermove","pointerdown"].forEach(t=>document.addEventListener(t,e=>{
 const n=tipTarget(e);
 if(n)return showTip(n,e.clientX,e.clientY);
 clearTimeout(tipTimer);
 if(tip.contains(e.target))return;
 if(t!=="pointerdown"&&tip.classList.contains("full"))tipTimer=setTimeout(hideTip,250); // time to cross the gap
 else hideTip();
}));
document.addEventListener("focusin",e=>{const n=tipTarget(e);if(n&&n.matches(":focus-visible"))showTip(n)});
document.addEventListener("focusout",e=>{if(tipTarget(e))hideTip()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")hideTip()});
window.addEventListener("scroll",hideTip,{passive:true});
document.documentElement.addEventListener("pointerleave",hideTip);
function dayBars(days){
 const W=640,H=200,L=34,R=10,T=10,B=26,n=days.length;
 const bw=Math.min(28,(W-L-R)/n-4);
 const X=i=>L+(W-L-R)*(i+.5)/n;
 const Y=p=>T+(H-T-B)*(1-p/100);
 let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" role="group" aria-label="Daily practice scores">`;
 [0,50,100].forEach(p=>{s+=`<line x1="${L}" x2="${W-R}" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(p)+4}" text-anchor="end" font-size="11" fill="var(--mute)">${p}</text>`});
 days.forEach((d,i)=>{
  if(typeof d.score!=="number")return;
  const col=(W-L-R)/n,label=fmtD(d.date)+": "+d.score+" out of 100, "+d.answered+" answered, "+d.skipped+" unanswered";
  const tip=[fmtD(d.date),"Score: "+d.score+" / 100",d.answered+" answered, "+d.skipped+" unanswered"].join("&#10;");
  s+=`<g class="hit" data-tip="${tip}" tabindex="0" role="img" aria-label="${label}"><rect x="${X(i)-col/2}" y="${T}" width="${col}" height="${Y(0)-T}" fill="transparent"/><rect class="mark" x="${X(i)-bw/2}" y="${Y(d.score)}" width="${bw}" height="${Y(0)-Y(d.score)}" rx="3" fill="${level(d.score).c}"/></g>`;
 });
 s+=`<text x="${X(0)}" y="${H-8}" text-anchor="${n===1?"middle":"start"}" font-size="11" fill="var(--mute)">${fmtD(days[0].date)}</text>`;
 if(n>1)s+=`<text x="${X(n-1)}" y="${H-8}" text-anchor="end" font-size="11" fill="var(--mute)">${fmtD(days[n-1].date)}</text>`;
 return s+"</svg>";
}
/* One past day, opened from the table on the Progress tab. */
async function renderHistoryDay(){
 const box=$("v-progress"),date=S.historyDate,e=dayEntry(S.P,date);
 const back=el("button",{className:"ghost small",text:"Back to progress",onclick:()=>{S.historyDate=null;renderProgress()}});
 box.replaceChildren(back,el("p",{className:"mute",text:"Loading "+fmtD(date)+"…"}));
 window.scrollTo({top:0});
 chrome("progress");
 let docs;
 try{
  const got=await Promise.all((e.setIds||[e.setId]).map(id=>S.db.doc(dayPath(id)).get()));
  docs=got.filter(x=>x.exists).map(x=>clone(x.data()));
 }catch(err){
  if(S.historyDate===date)box.replaceChildren(back,el("p",{text:"Could not load that day. Check your connection."}),el("button",{text:"Try again",onclick:renderHistoryDay}));
  return;
 }
 if(S.historyDate!==date)return; // the person moved on while it was loading
 box.replaceChildren(back,docs.length?resultView(docs):el("p",{text:"Nothing is saved for this day."}));
}
function renderProgress(){
 const box=$("v-progress"),P=S.P;
 const wrap=el("div");
 const days=(P.days||[]).slice();
 const scored=days.filter(x=>typeof x.score==="number");
 wrap.append(el("h2",{style:"margin-top:8px",text:"Daily practice"}),
  el("div",{className:"stats"},
   statTile("calendar",String(days.length),"days completed"),
   statTile("target",scored.length?Math.round(mean(scored.map(x=>x.score)))+"/100":"-","average score"),
   statTile("trend",scored.length>1?(function(){const a=scored[scored.length-1].score-scored[0].score;return(a>0?"+":"")+a})():"-","change since first day")));
 if(!days.length)wrap.append(el("div",{className:"stage center"},ART.draw("chart"),el("p",{className:"mute",text:"Your daily scores appear here after you submit your first set."})));
 else{
  const recent=days.slice(-30).filter(x=>typeof x.score==="number");
  if(recent.length){const ch=el("div");ch.innerHTML=dayBars(recent);wrap.append(el("div",{className:"stage chartcard"},ch,el("p",{className:"mute",text:(recent.length===1?"Your first scored day.":"Last "+recent.length+" scored days.")+" Days you did not submit are not counted."})))}
  const tw=el("div",{className:"tblwrap"}),t=el("table"),hr=el("tr");
  ["Counted for","Day score","Answered","Unanswered"].forEach(h=>hr.append(el("th",{text:h})));
  t.append(el("thead",null,hr));const tb=el("tbody");
  days.slice().reverse().forEach((d,i,arr)=>{
   const older=arr[i+1],tr=el("tr");
   const view=el("button",{className:"ghost small",style:"padding:3px 6px",text:fmtD(d.date),ariaLabel:"View feedback for "+fmtD(d.date),onclick:()=>{S.historyDate=d.date;renderHistoryDay()}});
   tr.append(el("td",null,view));
   if(typeof d.score==="number"){const c=pctCell(d.score);if(older&&typeof older.score==="number")c.append(delta(d.score,older.score));tr.append(c)}else tr.append(el("td",{className:"c",text:"-"}));
   tr.append(el("td",{className:"c",text:String(d.answered)}),el("td",{className:"c",text:String(d.skipped)}));
   tb.append(tr);
  });
  t.append(tb);tw.append(t);wrap.append(el("p",{className:"mute",text:"Select a date to see that day's answers and feedback."}),tw);
 }
 const att=(P.assessment&&P.assessment.attempts)||[];
 const assessHead=el("h2",{style:"margin-top:28px;scroll-margin-top:16px",text:"Skills assessment"});
 wrap.append(assessHead);
 if(att.length){
  const first=att[0],last=att[att.length-1];
  wrap.append(el("p",{text:att.length+" saved attempt"+(att.length>1?"s":"")+". Overall score: "+last.o+"%"+(att.length>1?" ("+(last.o-first.o>=0?"+":"")+(last.o-first.o)+" since your first attempt).":".")}));
  wrap.append(skillChart(att),el("p",{className:"mute",text:"Retake every month from your profile to see how you move."}));
  wrap.append(el("h3",{text:"Your latest report: what to work on"}),buildPlan(last.s,last.a),copyBox(()=>planText(last.s,last.o,last.a)));
 }
 box.replaceChildren(wrap);
 const parts=[["Daily practice",wrap.firstChild],["Skills assessment",assessHead]],work=[...wrap.querySelectorAll("h3")].pop();
 if(att.length&&work){work.style.scrollMarginTop="16px";parts.push(["What to work on",work])}
 chrome("progress",null,{title:"On this page",items:parts.map(([text,node])=>({text,go:goTo(node)}))});
}

/* ---------- profile ---------- */
function renderProfile(){
 const box=$("v-profile"),att=(S.P.assessment&&S.P.assessment.attempts)||[],last=att[att.length-1];
 const card=el("div",{className:"stage"},el("h2",{text:"Skills assessment"}));
 if(last){
  card.append(el("p",null,el("b",{text:"Overall: "+last.o+"% "}),el("span",{className:"pill",style:"background:"+level(last.o).c,text:level(last.o).l})),
   el("p",{className:"mute",text:"Last taken "+fmtDate(last.t)+". Your history and what to work on are on the Progress tab."}));
  STAGES.forEach((st,i)=>{
   const bar=el("i");bar.style.width=last.s[i]+"%";bar.style.background=level(last.s[i]).c;
   card.append(el("div",{className:"row"},el("div",{className:"n",text:st.short}),el("div",{className:"b"},bar),el("div",{className:"v",text:last.s[i]+"%"})));
  });
 }
 card.append(el("div",{className:"btns"},el("button",{text:"Retake assessment",onclick:()=>show("assess")})));
 const panels={details:()=>[detailsCard(),passwordCard()],assess:()=>[card],key:()=>[keyCard()]};
 const tabs=el("div",{className:"tabs",role:"tablist"},[["details","Details"],["assess","Assessment"],["key","API key"]].map(([k,n])=>
  el("button",{className:"tab"+(S.profileTab===k?" on":""),role:"tab",ariaSelected:String(S.profileTab===k),text:n,onclick:()=>{S.profileTab=k;renderProfile()}})));
 box.replaceChildren(el("button",{className:"ghost small",text:"Back",onclick:leaveProfile}),el("h2",{style:"margin-top:12px",text:"Profile"}),tabs,...panels[S.profileTab]());
}
/* The person's own Gemini key. It is kept in this browser only. */
function keyForm(onSaved){
 const msg=el("p",{className:"mute",role:"status",style:"margin:10px 0 0"});
 const key=field("Gemini API key",{type:"password",autocomplete:"off",spellcheck:false});
 const remove=el("button",{type:"button",className:"ghost",text:"Remove key",onclick:()=>{S.user.setKey("");status()}});
 function status(){
  const k=S.user.getKey();
  msg.textContent=k?"Using your key ending in "+k.slice(-4)+".":"Using the shared service.";
  remove.hidden=!k;
 }
 const form=el("form",null,key.node,el("div",{className:"btns",style:"margin-top:0"},el("button",{text:"Save key"}),remove),msg);
 form.onsubmit=e=>{
  e.preventDefault();const k=key.input.value.trim();
  if(!/^[\w.-]{20,200}$/.test(k)){msg.textContent="That does not look like a Gemini key. Copy the whole key and try again.";return}
  try{S.user.setKey(k)}catch(err){msg.textContent="This browser would not save the key.";return}
  key.input.value="";status();if(onSaved)onSaved();
 };
 status();
 return form;
}
const keyPrivacy=()=>el("p",{className:"mute",text:"The key is saved in this browser only, not in the database. It is sent to this site's server with each request so the server can call Google. Do not save it on a shared computer."});
function keyCard(){
 return el("div",{className:"stage"},el("h2",{text:"Your Gemini API key"}),
  el("p",{className:"mute"},"Optional. With your own key, scenarios and scoring use your Google quota and do not count toward the daily limit here. Get a key at ",el("a",{href:"https://aistudio.google.com/apikey",target:"_blank",rel:"noopener noreferrer",text:"aistudio.google.com"}),"."),
  keyPrivacy(),keyForm());
}
/* Reminder to add a key: at 1 PM and 5 PM local time, until this browser has one.
   If the app is closed at that time, it shows on the next visit that day. Only the latest missed one shows. */
const KEY_ASK_HOURS=[13,17];
let keyAsked="",lastTyped=0,keyTimer=null;
document.addEventListener("input",()=>{lastTyped=Date.now()},true);
function checkKeyAsk(){
 if(!S.me||document.visibilityState!=="visible"||S.user.getKey())return;
 const hour=KEY_ASK_HOURS.filter(h=>new Date().getHours()>=h).pop();
 if(!hour)return;
 const slot=todayStr()+" "+hour,store="keyAsk:"+S.me;
 let seen="";try{seen=localStorage.getItem(store)||""}catch(e){}
 if(seen===slot||keyAsked===slot)return;
 const open=!!document.querySelector("dialog[open]");
 if(!open&&Date.now()-lastTyped<10000)return; // do not cut in while someone is typing; the timer tries again
 keyAsked=slot;try{localStorage.setItem(store,slot)}catch(e){}
 if(!open)openKeyAsk();
}
function startKeyAsk(){
 if(keyTimer)return;
 keyTimer=setInterval(checkKeyAsk,15000);
 document.addEventListener("visibilitychange",checkKeyAsk);
 checkKeyAsk();
}
function openKeyAsk(){
 const dlg=el("dialog",{className:"ask"}),close=()=>dlg.close();
 const title=t=>el("h2",{id:"asktitle",text:t});
 dlg.setAttribute("aria-labelledby","asktitle");
 dlg.onclose=()=>dlg.remove();
 dlg.append(title("Add your Gemini API key"),
  el("p",{text:"With your own key, your scenarios and scoring use your Google quota instead of the shared one, and do not count toward the daily limit here. Google's free tier is normally enough for daily practice."}),
  el("h3",{text:"How to get a key"}),
  el("ol",null,
   el("li",null,"Open ",el("a",{href:"https://aistudio.google.com/apikey",target:"_blank",rel:"noopener noreferrer",text:"the API keys page in Google AI Studio"})," and sign in with your Google account. Accept the terms if asked."),
   el("li",null,"Click ",el("b",{text:"Create API key"}),". If a key is already listed, you can use that one."),
   el("li",{text:"Copy the whole key, come back here and paste it below."})),
  keyForm(()=>{
   dlg.replaceChildren(title("Your key is saved"),el("p",{text:"You will not see this reminder again in this browser. You can change or remove the key in your profile, on the API key tab."}),el("button",{type:"button",text:"Done",onclick:close}));
   if(S.view==="profile")renderProfile();
  }),
  keyPrivacy(),el("button",{type:"button",className:"ghost",text:"Not now",onclick:close}));
 document.body.append(dlg);dlg.showModal();
}
function field(label,props){const input=el("input",props);return{input,node:el("label",{className:"field"},label,input)}}
/* Cropped to a small square so it can live in the person's own record. */
async function shrinkPhoto(file){
 const img=await createImageBitmap(file),side=Math.min(img.width,img.height),c=el("canvas",{width:192,height:192}),g=c.getContext("2d");
 g.fillStyle="#fff";g.fillRect(0,0,192,192);
 g.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,192,192);
 return c.toDataURL("image/jpeg",.85);
}
function detailsCard(){
 const msg=el("p",{className:"mute",role:"status",style:"margin:10px 0 0"});
 const face=el("div",{className:"pfp big"},faceOf());
 const file=el("input",{type:"file",accept:"image/*",hidden:true});
 const upload=el("button",{type:"button",className:"ghost small",text:"Upload photo",onclick:()=>file.click()});
 const remove=el("button",{type:"button",className:"ghost small",text:"Remove photo",hidden:!safePhoto(profileOf().photo),onclick:()=>setPhoto("")});
 async function setPhoto(photo){
  msg.textContent="Saving…";
  try{await saveP(p=>{p.profile=Object.assign({},p.profile,{photo})})}catch(e){msg.textContent="Could not save the photo. Check your connection.";return}
  face.replaceChildren(faceOf());remove.hidden=!photo;renderAvatar();msg.textContent=photo?"Photo saved.":"Photo removed.";
 }
 file.onchange=async()=>{
  const f=file.files[0];file.value="";if(!f)return;
  let photo;try{photo=await shrinkPhoto(f)}catch(e){msg.textContent="That file could not be read as a picture. Try a JPG or PNG.";return}
  setPhoto(photo);
 };
 const name=field("Name",{value:profileOf().name||"",maxLength:80,autocomplete:"name"});
 const role=field("Job title",{value:profileOf().role||"",maxLength:80,autocomplete:"organization-title"});
 const email=field("Email",{type:"email",value:S.name,required:true,autocomplete:"email"});
 const save=el("button",{text:"Save details"});
 const form=el("form",null,name.node,role.node,email.node,save,msg);
 form.onsubmit=async e=>{
  e.preventDefault();save.disabled=true;msg.textContent="Saving…";
  try{
   await saveP(p=>{p.profile=Object.assign({},p.profile,{name:name.input.value.trim(),role:role.input.value.trim()})});
   renderAvatar();face.replaceChildren(faceOf());
   const next=email.input.value.trim();
   if(next&&next.toLowerCase()!==S.name.toLowerCase()){
    try{await S.user.changeEmail(next);msg.textContent="Saved. To change your email, open the confirmation link we sent. You may need to confirm from both addresses."}
    catch(err){msg.textContent="Details saved, but the email was not changed: "+err.message}
   }else msg.textContent="Saved.";
  }catch(err){msg.textContent="Could not save. Check your connection and try again."}
  save.disabled=false;
 };
 return el("div",{className:"stage"},el("h2",{text:"Your details"}),
  el("div",{className:"btns",style:"align-items:center;margin:10px 0 16px"},face,upload,remove,file),form);
}
function passwordCard(){
 const msg=el("p",{className:"mute",role:"status",style:"margin:10px 0 0"});
 const cur=field("Current password",{type:"password",required:true,autocomplete:"current-password"});
 const next=field("New password",{type:"password",required:true,minLength:6,autocomplete:"new-password"});
 const again=field("Repeat new password",{type:"password",required:true,autocomplete:"new-password"});
 const btn=el("button",{text:"Change password"});
 const form=el("form",null,cur.node,next.node,again.node,btn,msg);
 form.onsubmit=async e=>{
  e.preventDefault();
  if(next.input.value!==again.input.value){msg.textContent="The two new passwords do not match.";return}
  btn.disabled=true;msg.textContent="Working…";
  try{await S.user.changePassword(cur.input.value,next.input.value);form.reset();msg.textContent="Password changed."}
  catch(err){msg.textContent=err.message||"Could not reach the sign-in service. Try again."}
  btn.disabled=false;
 };
 return el("div",{className:"stage"},el("h2",{text:"Change password"}),form);
}

/* ---------- domains ---------- */
function renderDomains(){
 const box=$("v-domains"),dm=S.P.domains||{};
 const wrap=el("div");
 wrap.append(el("div",{className:"stage"},hero("map",el("h2",{text:"Domain knowledge"}),el("p",{className:"mute",text:"Each scenario belongs to a business domain. This shows how well you handle each one. Scores are the average of your answered scenarios, and unanswered ones are counted separately."}))));
 const practiced=DOMAINS.filter(n=>dm[n]&&(dm[n].n>0||dm[n].skipped>0));
 const rows=practiced.sort((a,b)=>((dm[a].n?dm[a].sum/dm[a].n:-1)-(dm[b].n?dm[b].sum/dm[b].n:-1)));
 if(!rows.length)wrap.append(el("p",{text:"Nothing yet. Your domain scores appear after your first submitted set."}));
 rows.forEach(n=>{
  const m=dm[n],avg=m.n?Math.round(m.sum/m.n):null;
  const card=el("div",{className:"stage"});
  const l=avg===null?null:level(avg);
  card.append(el("h2",null,document.createTextNode(n),el("span",{className:"badge",text:m.n+" answered"+(m.skipped?", "+m.skipped+" unanswered":"")})));
  if(avg!==null){
   const bar=el("i");bar.style.width=avg+"%";bar.style.background=l.c;
   card.append(el("div",{className:"row"},el("div",{className:"n",text:"Average score"}),el("div",{className:"b"},bar),el("div",{className:"v",text:avg+"/100"})));
   const ca=CRIT.map(([k,nm])=>({k,nm,v:m[k]/m.n}));
   const weak=ca.slice().sort((a,b)=>a.v-b.v)[0];
   card.append(el("p",{className:"mute",text:"Weakest area here: "+weak.nm.toLowerCase()+" ("+weak.v.toFixed(1)+" of 4). Last practiced "+fmtD(m.last)+"."}));
  }else card.append(el("p",{className:"mute",text:"Only unanswered so far. Last seen "+fmtD(m.last)+"."}));
  if(m.notes&&m.notes.length){const det=el("details");det.append(el("summary",{text:"What to know about this domain"}),el("ul",null,m.notes.map(x=>el("li",{text:x}))));card.append(det)}
  wrap.append(card);
 });
 const rest=DOMAINS.filter(n=>!practiced.includes(n));
 if(rest.length)wrap.append(el("h3",{text:"Not practiced yet ("+rest.length+")"}),el("p",{className:"mute",text:rest.join(", ")+". New sets favor domains you have not seen or score lowest in."}));
 box.replaceChildren(wrap);
}

/* ---------- team (editors and owner only) ---------- */
function watchTeam(){
 if(S.teamUnsub||!S.canEdit)return;
 try{S.teamUnsub=S.db.collection("people").onSnapshot(s=>{S.team=s.docs.map(d=>d.data()).filter(Boolean);if(S.view==="team")renderTeam()},()=>{S.team=[];S.teamErr=true;if(S.view==="team")renderTeam()})}catch(e){S.teamErr=true}
}
async function renderTeam(){
 const box=$("v-team");
 if(!S.canEdit){box.replaceChildren(el("p",{className:"mute",text:"The team overview is for the owner and editors."}));return}
 if(!S.team){box.replaceChildren(el("p",{className:"mute",text:"Loading the team…"}));return}
 const rows=S.team.filter(p=>p.uid);
 if(!rows.length){box.replaceChildren(el("p",{text:"Nobody has saved results yet."}));return}
 let ps={};try{ps=await S.user.profiles(rows.map(r=>r.uid))||{}}catch(e){}
 const wrap=el("div");
 wrap.append(el("h2",{style:"margin-top:8px",text:"Team"}),el("p",{className:"mute",text:"A summary per person. You see scores and domains, not their written answers."}));
 const tw=el("div",{className:"tblwrap"}),t=el("table"),hr=el("tr");
 ["Person","Assessment","Days done","Avg score","Streak","Last counted","Strongest domain","Weakest domain"].forEach(h=>hr.append(el("th",{text:h})));
 t.append(el("thead",null,hr));const tb=el("tbody");
 rows.forEach(p=>{
  const tr=el("tr");
  const nm=(p.profile&&p.profile.name)||(ps[p.uid]&&ps[p.uid].name)||(p.uid===S.me?"You":"Teammate");
  const att=(p.assessment&&p.assessment.attempts)||[];
  const days=p.days||[];const sc=days.filter(x=>typeof x.score==="number").map(x=>x.score);
  const dm=p.domains||{};
  const ds=Object.keys(dm).filter(k=>dm[k].n>0).map(k=>({k,v:dm[k].sum/dm[k].n})).sort((a,b)=>b.v-a.v);
  tr.append(el("td",{text:nm}));
  tr.append(att.length?pctCell(att[att.length-1].o):el("td",{className:"c",text:"-"}));
  tr.append(el("td",{className:"c",text:String(days.length)}));
  tr.append(sc.length?pctCell(Math.round(mean(sc))):el("td",{className:"c",text:"-"}));
  tr.append(el("td",{className:"c",text:String(streakOf(p))}));
  tr.append(el("td",{text:p.lastSubmitDate?fmtD(p.lastSubmitDate):"-"}));
  tr.append(el("td",{text:ds.length?ds[0].k+" ("+Math.round(ds[0].v)+")":"-"}),el("td",{text:ds.length>1?ds[ds.length-1].k+" ("+Math.round(ds[ds.length-1].v)+")":"-"}));
  tb.append(tr);
 });
 t.append(tb);tw.append(t);wrap.append(tw);
 box.replaceChildren(wrap);
}

(function(){
 const hot=window.claude&&window.claude.hot;
 if(hot&&hot.snapshot)hot.snapshot(()=>({a:state.a}));
 const start=d=>{if(d&&d.a)state.a=d.a;boot()};
 if(hot&&hot.ready)hot.ready(start);else start({});
})();
