(() => {
"use strict";

const items = {
prepare:[
["Name an incident lead and backup","Agree who can initiate response, make business decisions and contact providers.","https://samchuckrisk.com/cybersecurity"],
["Keep a trusted contact sheet offline","Record IT/security support, bank, leadership, insurer and counsel in a secure offline copy.","https://samchuckrisk.com/cybersecurity"],
["Identify business-critical assets","List critical applications, devices, vendors and business processes; prioritize safety and continuity.","https://samchuckrisk.com/cybersecurity"],
["Enable strong authentication","Require MFA for email, administration and remote access; prefer phishing-resistant methods where supported.","https://samchuckrisk.com/cybersecurity"],
["Confirm tested backups","Verify isolated or protected backups and rehearse restoring critical information.","https://samchuckrisk.com/briefing/hybrid-security"],
["Patch and restrict access","Establish regular updates, remove unused accounts and give people only required access.","https://samchuckrisk.com/cybersecurity"],
["Verify sensitive requests independently","Use known numbers and independent approval for payment changes, account resets and urgent executive requests.","https://samchuckrisk.com/cybersecurity"],
["Rehearse a tabletop exercise","Practise a ransomware, account compromise or impersonation scenario; assign corrective actions.","https://samchuckrisk.com/defensive-co-scaling"]
],
recover:[
["Agree on a safe restoration sequence","Have the authorized technical team confirm containment and prioritize critical services.","https://samchuckrisk.com/cybersecurity"],
["Restore from verified clean sources","Use trusted backups and responder-approved rebuilding procedures; test before reconnecting.","https://samchuckrisk.com/briefing/hybrid-security"],
["Secure identities and access","With IT, review affected accounts, revoke compromised access and strengthen authentication.","https://samchuckrisk.com/cybersecurity"],
["Communicate and document","Coordinate accurate staff, customer and partner messages; confirm reporting obligations with counsel.","https://samchuckrisk.com/cybersecurity"],
["Review business impact and unresolved risks","Document interrupted operations, recovery decisions, evidence locations and outstanding issues.","https://samchuckrisk.com/cybersecurity"],
["Run an after-action review","Identify root causes where possible, assign owners and dates, and revise the protocol.","https://samchuckrisk.com/defensive-co-scaling"]
]};

const scenarios={
ransomware:{name:"Ransomware or locked files",description:"Unexpected encryption, ransom demand or rapid loss of file access.",steps:[
["Activate your emergency contacts","Use a known-clean device or phone to reach authorized IT/security support. Tell them what you observed.","https://samchuckrisk.com/cybersecurity"],
["Coordinate isolation of affected systems","Work with your responder to disconnect affected equipment from networks if safe. Avoid indiscriminate shutdowns; protect life-safety and essential services.","https://samchuckrisk.com/cybersecurity"],
["Preserve potential evidence","Do not wipe, reinstall or run unapproved tools. Save observations securely and let responders collect technical evidence.","https://samchuckrisk.com/cybersecurity"],
["Protect backups and critical operations","Have IT verify separation of backup systems and assess which essential services must be maintained.","https://samchuckrisk.com/briefing/hybrid-security"],
["Escalate, assess and report","Contact counsel, insurer and the appropriate authorities as advised. Do not negotiate or pay without qualified guidance.","https://samchuckrisk.com/cybersecurity"]]},
email:{name:"Email or account takeover",description:"Suspicious login, unexpected email rules or messages sent without authorization.",steps:[
["Reach IT from a trusted device","Avoid the suspected account and use a verified phone number or other independent communications channel.","https://samchuckrisk.com/cybersecurity"],
["Ask authorized administrators to contain access","Have them secure the account, revoke suspicious sessions and review related accounts, sign-in logs, rules and permissions.","https://samchuckrisk.com/cybersecurity"],
["Check for payment or data exposure","Notify finance if payment instructions were altered; use known contacts to verify outstanding transactions.","https://samchuckrisk.com/cybersecurity"],
["Preserve messages and logs","Keep relevant metadata and times through authorized channels. Avoid deleting suspicious content until advised.","https://samchuckrisk.com/cybersecurity"],
["Coordinate reporting and recovery","Work with responders, affected partners and counsel to assess the scope and appropriate notifications.","https://samchuckrisk.com/cybersecurity"]]},
fraud:{name:"AI impersonation or payment fraud",description:"An urgent, unusual call, video, email or message requests money, credentials or confidential information.",steps:[
["Stop the requested action","Do not transfer funds, share credentials, or disclose sensitive information until independently verified.","https://samchuckrisk.com/cybersecurity"],
["Verify using a known contact route","Call the person or organization on a pre-existing trusted number. Require normal second-person approval.","https://samchuckrisk.com/cybersecurity"],
["If funds moved, contact the bank immediately","Use the bank's official contact details, ask about a transfer recall, and follow its fraud procedures.","https://samchuckrisk.com/cybersecurity"],
["Preserve records securely","Keep message, transfer and caller details for authorized investigators. Don't send evidence to unknown parties.","https://samchuckrisk.com/cybersecurity"],
["Escalate and report","Inform finance, security, counsel and applicable fraud-reporting authorities; alert impacted partners as appropriate.","https://samchuckrisk.com/cybersecurity"]]},
leak:{name:"Suspected data exposure",description:"An unauthorized disclosure, suspicious sharing link, or possible theft of information.",steps:[
["Notify your authorized IT/security and privacy lead","Use a trusted contact method. Describe what is known without forwarding sensitive data unnecessarily.","https://samchuckrisk.com/cybersecurity"],
["Contain unauthorized access with IT","Have administrators secure exposed services or sharing permissions while preserving relevant records.","https://samchuckrisk.com/cybersecurity"],
["Preserve records","Record times and observations; ensure relevant logs and access history remain available to responders.","https://samchuckrisk.com/cybersecurity"],
["Assess affected information and people","Let qualified responders establish the scope; consult counsel on privacy and contractual notification obligations.","https://samchuckrisk.com/cybersecurity"],
["Coordinate approved communications","Use verified recipients and accurate facts. Protect potentially affected people from further disclosure.","https://samchuckrisk.com/cybersecurity"]]},
unknown:{name:"Something suspicious / not sure",description:"An unexplained alert, device behavior or possible compromise.",steps:[
["Pause unusual activity","Don't click new prompts, approve requests, download tools, or continue sensitive work on a suspected device.","https://samchuckrisk.com/cybersecurity"],
["Contact authorized IT/security","Use a known-clean device or phone and explain what happened. Do not trust contact information in a suspicious message.","https://samchuckrisk.com/cybersecurity"],
["Follow responder-led containment","Do not make broad network or device changes without assessing safety and operational implications.","https://samchuckrisk.com/cybersecurity"],
["Preserve observations","Note what you saw and when; keep potential evidence in an approved secure location.","https://samchuckrisk.com/cybersecurity"],
["Agree on next steps","Ask the responder to help determine scope, notification needs and a recovery path.","https://samchuckrisk.com/cybersecurity"]]}
};

const scoreQuestions = items.prepare.map(([title, desc]) => ({title, desc}));

const challenge = [
  {
    channel: "AI voice call",
    prompt: "Your phone rings. The voice sounds like your CEO. They say they are boarding a flight and need you to wire a supplier today. They ask you not to mention it in the office chat.",
    answer: "scam",
    why: "A familiar voice is no longer proof. Urgency, secrecy, and a payment request are classic impersonation flags. Hang up and call the CEO on a known number."
  },
  {
    channel: "Email",
    prompt: "An email from it-support@micros0ft-login.example says your mailbox will be locked in 30 minutes unless you sign in on the linked page.",
    answer: "scam",
    why: "Look-alike domains, countdown threats, and login links in unexpected mail are phishing. Open the real service from a bookmark or typed address instead."
  },
  {
    channel: "SMS",
    prompt: "A text says: \"Bank alert: unusual transfer. Reply YES and send the 6-digit code we just texted you so we can stop it.\"",
    answer: "scam",
    why: "Banks do not ask you to forward one-time codes. A request for a code is an account-takeover attempt. Call the number on your card or banking app."
  },
  {
    channel: "Payment request",
    prompt: "A long-time vendor emails new bank details and asks you to use them for this afternoon's invoice. The display name matches, but the reply-to address is slightly different.",
    answer: "scam",
    why: "Changed payment instructions need independent verification on a known phone number. A look-alike reply-to address is a common business-email-compromise clue."
  },
  {
    channel: "Workplace message",
    prompt: "Your office manager messages in the usual staff channel: \"Reminder: the planned email maintenance window is tonight. No passwords needed. I'll post again if the time changes.\"",
    answer: "legit",
    why: "This uses a known channel, matches a planned change, and asks for no credentials, codes, or money. Still fine to confirm with the manager if anything feels off."
  }
];

const drillSteps = [
  {title:"Set the scene", body:"It is Monday, 8:12 a.m. Staff cannot open shared files. A note on one screen demands payment. The phones still work. Ask the room: what do we know, and what do we not know yet?"},
  {title:"Name the lead", body:"Confirm who is the incident lead and who is the backup. The lead does not have to be the most technical person. They keep decisions, contacts, and a simple timeline."},
  {title:"First 15 minutes", body:"Use a known-clean phone to reach authorized IT or your security responder. Do not pay, wipe machines, or follow instructions in the ransom note. Write down what you saw and when."},
  {title:"Protect what still works", body:"Ask IT to check whether backups are separated. List the services you must keep running today: phones, payments, safety systems, customer commitments."},
  {title:"Talk to people calmly", body:"Draft a short staff note: what happened, what not to do, and who to call. Do not speculate. Customer or regulator notices wait for confirmed facts and qualified advice."},
  {title:"Restore and review", body:"Reconnect only after responders confirm a safe path and clean sources. Then hold a short after-action: what slowed you down, who owns each fix, and when you will practise again."}
];

const prices = {
  USD: {amount:"$19", label:"USD / month", alt:"Also $19 CAD · €19 EUR per month", line:"$19 USD per month"},
  CAD: {amount:"$19", label:"CAD / month", alt:"Also $19 USD · €19 EUR per month", line:"$19 CAD per month"},
  EUR: {amount:"€19", label:"EUR / month", alt:"Also $19 USD · $19 CAD per month", line:"€19 EUR per month"}
};
const PLAN_COPY="$19 USD / $19 CAD / €19 EUR per month";

function detectCurrency(){
  const lang=(navigator.language||"").toLowerCase();
  const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"");
  if(lang.endsWith("-ca")||lang==="fr-ca"||/^(America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Whitehorse|Yellowknife|Iqaluit|Moncton|Goose_Bay|Glace_Bay|Blanc-Sablon|Dawson|Creston|Fort_Nelson|Cambridge_Bay|Rankin_Inlet|Resolute|Inuvik|Dawson_Creek))$/.test(tz))return "CAD";
  if(/^(en-gb|en-ie|de|fr|es|it|nl|pt|pl|sv|da|fi|nb|nn|el|cs|hu|ro|sk|sl|hr|bg|lt|lv|et|mt|ga)/.test(lang)||/^Europe\//.test(tz))return "EUR";
  return "USD";
}
let phase="prepare", incident="ransomware", memory={}, filter="all", scoreStep=0, scoreAnswers=[], challengeStep=0, challengeScore=0, challengeLocked=false, drillStep=0, currency=detectCurrency();
try{memory=JSON.parse(localStorage.getItem("breachstance-checks-v1")||"{}")||{};if(typeof memory!=="object"||Array.isArray(memory))memory={}}catch(e){memory={}}
try{const saved=localStorage.getItem("breachstance-currency-v1");if(saved&&prices[saved])currency=saved}catch(e){}

const $=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const count=(prefix,n)=>Array.from({length:n},(_,i)=>!!memory[prefix+":"+i]).filter(Boolean).length;
const siteUrl=()=>"https://breachstance.com/";
function save(){try{localStorage.setItem("breachstance-checks-v1",JSON.stringify(memory));}catch(e){}}
function sync(){const p=count("prepare",8),r=count("recover",6);$("heroProgress").textContent=p;$("heroBar").style.width=p/8*100+"%";$("prepareCount").textContent=p+"/8";$("recoverCount").textContent=r+"/6";}

async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){
    const area=document.createElement("textarea");area.value=text;document.body.append(area);area.select();
    let ok=false;try{ok=document.execCommand("copy")}catch(err){}
    area.remove();return ok;
  }
}

function learn(url){return url?'<a class="learn-more" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">Learn more</a>':""}

function tasks(list,prefix){
  return '<div class="tasks">'+list.map((row,i)=>{
    const [title,desc,url]=row,k=prefix+":"+i;
    return '<label class="task '+(memory[k]?'done':'')+'"><input type="checkbox" data-key="'+k+'" '+(memory[k]?'checked':'')+'><span><strong>'+escape(title)+'</strong><small>'+escape(desc)+'</small>'+learn(url)+'</span></label>';
  }).join("")+'</div>';
}

function render(){
  document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===phase)));
  let panel=$("panel");
  if(phase==="respond"){
    let sc=scenarios[incident],n=count("respond-"+incident,sc.steps.length);
    panel.innerHTML='<div class="panel-head"><div><h3>Response mode</h3><p>Use this as a decision-support checklist alongside your authorized incident response team.</p></div><span class="status">'+n+'/'+sc.steps.length+' done</span></div><div class="alert-box"><strong>Suspected active attack?</strong> Use a known-clean device or trusted phone to contact your security/IT responder first. If there is an immediate risk to people or essential safety systems, follow emergency procedures.</div><div class="incident-select"><label for="incident">What are you experiencing?</label><select id="incident">'+Object.entries(scenarios).map(([k,s])=>'<option value="'+k+'" '+(k===incident?'selected':'')+'>'+escape(s.name)+'</option>').join("")+'</select><p class="micro" style="color:#3d4f66;margin:0">'+escape(sc.description)+'</p></div>'+tasks(sc.steps,"respond-"+incident);
    $("incident").addEventListener("change",e=>{incident=e.target.value;render();$("incident").focus()});
  }else{
    let list=items[phase],n=count(phase,list.length),pre=phase==="prepare";
    panel.innerHTML='<div class="panel-head"><div><h3>'+(pre?'Readiness checklist':'Recovery checklist')+'</h3><p>'+(pre?'Mark each control only when it is actually in place. Progress is not a security rating.':'Work through restoration with your incident responders; do not reconnect systems just because a checklist is complete.')+'</p></div><span class="status">'+n+'/'+list.length+' done</span></div><div class="track" aria-label="Checklist completion"><i style="width:'+n/list.length*100+'%"></i></div>'+tasks(list,phase);
  }
  panel.querySelectorAll("input[data-key]").forEach(input=>input.addEventListener("change",e=>{
    let k=e.target.dataset.key;memory[k]=e.target.checked;save();sync();render();
    const next=Array.from($("panel").querySelectorAll("input")).find(x=>x.dataset.key===k);if(next)next.focus();
  }));
  panel.querySelectorAll(".learn-more").forEach(a=>a.addEventListener("click",e=>e.stopPropagation()));
}

function open(p,scroll){phase=p;render();if(scroll)document.getElementById("workspace").scrollIntoView({behavior:"smooth",block:"start"})}

function incidents(){return Array.isArray(window.BREACHSTANCE_INCIDENTS)?window.BREACHSTANCE_INCIDENTS:[]}

function renderTracker(){
  const grid=$("incidentGrid");
  const list=incidents().filter(item=>filter==="all"||item.status===filter);
  if(!list.length){grid.innerHTML='<p class="disclaimer">No tracker cards match this filter.</p>';return}
  grid.innerHTML=list.map(item=>'<article class="incident-card'+(item.status==="example"?' example':'')+'"><div class="confidential-watermark" aria-hidden="true"><span>CONFIDENTIAL · BRIEFING</span></div><div class="meta-row"><span class="tag'+(item.status==="example"?' example':'')+'">'+(item.status==="example"?'Example / template':'Verified public advisory')+'</span><span class="tag kind">'+escape(item.kind)+'</span></div><p class="micro dark">'+escape(item.dateLabel)+' · '+escape(item.region)+'</p><h3>'+escape(item.title)+'</h3><p>'+escape(item.summary)+'</p><div class="card-actions"><button class="btn primary small" type="button" data-check="'+escape(item.id)+'">Open 2-Minute Check</button><button class="btn outline small" type="button" data-share="'+escape(item.id)+'">Copy share link</button></div></article>').join("");
  grid.querySelectorAll("[data-check]").forEach(btn=>btn.addEventListener("click",()=>openCheck(btn.dataset.check,true)));
  grid.querySelectorAll("[data-share]").forEach(btn=>btn.addEventListener("click",async()=>{
    const ok=await copyText(siteUrl()+"#check-"+btn.dataset.share);
    btn.textContent=ok?"Link copied":"Copy failed";
    setTimeout(()=>{btn.textContent="Copy share link"},1600);
  }));
}

function checkMarkup(item){
  return '<div class="kicker">2-MINUTE CHECK</div><h3 id="checkTitle">'+escape(item.title)+'</h3><p class="micro dark">'+escape(item.dateLabel)+' · '+escape(item.region)+(item.status==="example"?' · Labelled example, not a live incident':'')+'</p><h4>What happened</h4><p>'+escape(item.whatHappened)+'</p><h4>Who is affected</h4><p>'+escape(item.whoAffected)+'</p><h4>Three immediate actions</h4><ol>'+item.actions.map(a=>'<li>'+escape(a)+'</li>').join("")+'</ol><h4>Sources</h4><div class="source-list">'+(item.sources||[]).map(s=>'<a href="'+escape(s.href)+'" target="_blank" rel="noopener noreferrer">'+escape(s.label)+'</a>').join("")+'</div><div class="share-row" style="margin-top:18px"><button class="btn primary small" type="button" id="copyCheckLink">Copy share link</button><button class="btn outline small" type="button" data-close-modal>Close</button></div><p class="disclaimer">This is a plain-language briefing, not legal advice or a live incident notice.</p>';
}

function openCheck(id,push){
  const item=incidents().find(x=>x.id===id);if(!item)return;
  $("checkBody").innerHTML=checkMarkup(item);
  $("checkModal").hidden=false;
  document.body.style.overflow="hidden";
  $("copyCheckLink").addEventListener("click",async()=>{
    const ok=await copyText(siteUrl()+"#check-"+item.id);
    $("copyCheckLink").textContent=ok?"Link copied":"Copy failed";
  });
  $("checkModal").querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeCheck));
  if(push)history.replaceState(null,"","#check-"+id);
  $("checkModal").querySelector(".modal-close").focus();
}

function closeCheck(){
  $("checkModal").hidden=true;
  document.body.style.overflow="";
  if(location.hash.startsWith("#check-"))history.replaceState(null,"","#tracker");
}

function renderScore(){
  const root=$("scoreApp");
  if(scoreStep<scoreQuestions.length){
    const q=scoreQuestions[scoreStep];
    root.innerHTML='<div class="progress-label">Question '+(scoreStep+1)+' of '+scoreQuestions.length+'</div><h3>'+escape(q.title)+'</h3><p>'+escape(q.desc)+'</p><div class="choice-list"><label class="choice"><input type="radio" name="scoreQ" value="yes"> Yes, this is in place</label><label class="choice"><input type="radio" name="scoreQ" value="no"> Not yet</label></div><button class="btn primary" type="button" id="scoreNext" disabled>Continue</button><p class="disclaimer">Self-assessment only. This is not a formal security certification or rating.</p>';
    root.querySelectorAll("input[name=scoreQ]").forEach(input=>input.addEventListener("change",()=>{$("scoreNext").disabled=false}));
    $("scoreNext").addEventListener("click",()=>{
      const picked=root.querySelector("input[name=scoreQ]:checked");if(!picked)return;
      scoreAnswers[scoreStep]=picked.value==="yes";scoreStep+=1;renderScore();
    });
    return;
  }
  const score=scoreAnswers.filter(Boolean).length;
  const missed=scoreQuestions.filter((_,i)=>!scoreAnswers[i]);
  const badge="Breach-Ready "+score+"/8";
  const blurb="I scored "+badge+" on BreachStance's 60-second readiness check. It is a self-assessment, not a certification. Try it: "+siteUrl()+"#score";
  root.innerHTML='<div class="score-result"><div class="badge" id="scoreBadge">'+escape(badge)+'</div><h3>You have a starting point. You\'ve got this.</h3><p>'+(missed.length?'Here are the next steps for the items you have not locked in yet.':'All eight prepare items are marked in place. Keep rehearsing so the plan stays current.')+'</p>'+(missed.length?'<ul class="next-steps">'+missed.map(q=>'<li><strong>'+escape(q.title)+'</strong><br>'+escape(q.desc)+'</li>').join("")+'</ul>':'')+'<div class="share-row"><button class="btn primary" type="button" id="downloadBadge">Download share card</button><button class="btn outline" type="button" id="copyScore">Copy share blurb</button><button class="btn outline" type="button" id="retakeScore">Retake check</button></div><p class="disclaimer">This score is a self-assessment, not a formal security certification or rating. It does not measure technical controls on your systems.</p><div class="canvas-holder"><canvas id="badgeCanvas" width="1200" height="630"></canvas></div></div>';
  $("downloadBadge").addEventListener("click",()=>downloadBadge(score,badge));
  $("copyScore").addEventListener("click",async()=>{const ok=await copyText(blurb);$("copyScore").textContent=ok?"Blurb copied":"Copy failed"});
  $("retakeScore").addEventListener("click",()=>{scoreStep=0;scoreAnswers=[];renderScore()});
}

function drawMark(ctx,x,y,size){
  const s=size/64;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(s,s);
  ctx.fillStyle="#0f2442";
  roundRect(ctx,0,0,64,64,14);
  ctx.fill();
  ctx.fillStyle="#1e40af";
  ctx.beginPath();ctx.moveTo(32,8.5);ctx.lineTo(51.5,16.2);ctx.lineTo(51.5,31.3);ctx.bezierCurveTo(51.5,42.4,43.1,50.1,32,54);ctx.bezierCurveTo(20.9,50.1,12.5,42.4,12.5,31.3);ctx.lineTo(12.5,16.2);ctx.closePath();ctx.fill();
  ctx.fillStyle="#1d4ed8";
  ctx.beginPath();ctx.moveTo(32,8.5);ctx.lineTo(12.5,16.2);ctx.lineTo(12.5,31.3);ctx.bezierCurveTo(12.5,42.4,20.9,50.1,32,54);ctx.closePath();ctx.fill();
  ctx.fillStyle="#2563eb";
  ctx.beginPath();ctx.moveTo(32,8.5);ctx.lineTo(51.5,16.2);ctx.lineTo(51.5,31.3);ctx.bezierCurveTo(51.5,42.4,43.1,50.1,32,54);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffffff";
  ctx.beginPath();ctx.moveTo(32,14.6);ctx.lineTo(44.8,19.6);ctx.lineTo(44.8,30.2);ctx.bezierCurveTo(44.8,37.3,39.4,42.4,32,45);ctx.bezierCurveTo(24.6,42.4,19.2,37.3,19.2,30.2);ctx.lineTo(19.2,19.6);ctx.closePath();ctx.fill();
  ctx.strokeStyle="#0f2442";ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(32,19.2);ctx.lineTo(32,39.6);ctx.stroke();
  ctx.strokeStyle="#1d4ed8";ctx.beginPath();ctx.moveTo(22.4,28.8);ctx.lineTo(41.6,28.8);ctx.stroke();
  ctx.fillStyle="#1d4ed8";
  ctx.beginPath();ctx.moveTo(32,25.6);ctx.lineTo(35.4,28.8);ctx.lineTo(32,32);ctx.lineTo(28.6,28.8);ctx.closePath();ctx.fill();
  ctx.restore();
}

function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}

function downloadBadge(score,badge){
  const canvas=$("badgeCanvas"),ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,1200,630);
  ctx.fillStyle="#f4f7fb";ctx.fillRect(860,0,340,630);
  ctx.fillStyle="#1d4ed8";ctx.fillRect(0,0,18,630);
  ctx.save();
  ctx.translate(600,315);ctx.rotate(-Math.PI/7);
  ctx.fillStyle="rgba(15,36,66,0.05)";ctx.font="800 78px Inter, Segoe UI, sans-serif";ctx.textAlign="center";ctx.fillText("CONFIDENTIAL",0,0);
  ctx.restore();
  ctx.textAlign="left";
  drawMark(ctx,72,52,58);
  ctx.fillStyle="#0f2442";ctx.font="780 30px Inter, Segoe UI, sans-serif";ctx.fillText("Breach",146,90);
  ctx.fillStyle="#1d4ed8";ctx.fillText("Stance",246,90);
  ctx.fillStyle="#0f2442";ctx.font="800 68px Inter, Segoe UI, sans-serif";ctx.fillText(badge,72,250);
  ctx.fillStyle="#3d4f66";ctx.font="400 30px Inter, Segoe UI, sans-serif";
  wrapText(ctx,"60-second business readiness self-assessment",72,320,760,40);
  ctx.fillStyle="#1d4ed8";ctx.font="700 26px Inter, Segoe UI, sans-serif";ctx.fillText(score>=6?"You've got this. Keep tightening the remaining gaps.":"A calm next step beats a perfect score.",72,430);
  ctx.fillStyle="#4a5d73";ctx.font="400 22px Inter, Segoe UI, sans-serif";ctx.fillText("Not a formal security certification or rating  ·  breachstance.com",72,560);
  ctx.fillStyle="#0f2442";ctx.font="800 18px Inter, Segoe UI, sans-serif";ctx.fillText("EXECUTIVE",910,250);
  ctx.fillStyle="#1d4ed8";ctx.font="800 18px Inter, Segoe UI, sans-serif";ctx.fillText("READINESS",910,276);
  ctx.fillStyle="#3d4f66";ctx.font="600 16px Inter, Segoe UI, sans-serif";ctx.fillText("Self-assessment",910,312);
  ctx.fillText("dossier",910,334);
  const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="breachstance-"+score+"-of-8.png";a.click();
}

function wrapText(ctx,text,x,y,max,line){
  const words=text.split(" ");let row="";
  words.forEach(word=>{
    const test=row?row+" "+word:word;
    if(ctx.measureText(test).width>max){ctx.fillText(row,x,y);row=word;y+=line}else row=test;
  });
  if(row)ctx.fillText(row,x,y);
}

function renderChallenge(){
  const root=$("challengeApp");
  if(challengeStep>=challenge.length){
    const link=siteUrl()+"#challenge";
    const blurb="Challenge your team or parents: can you spot the scam? Try BreachStance's 5-question Legit or Scam check: "+link;
    root.innerHTML='<div class="challenge-result"><div class="badge">Score '+challengeScore+'/'+challenge.length+'</div><h3>'+(challengeScore>=4?"Sharp eye. Share the drill.":"Good practice. The red flags get clearer each round.")+'</h3><p>Use this as a conversation starter with staff or family. Scammers rely on speed; a pause is a win.</p><div class="share-row"><button class="btn primary" type="button" id="copyChallenge">Copy challenge link</button><button class="btn outline" type="button" id="retryChallenge">Try again</button></div><p class="disclaimer">Training scenarios only. They are not live alerts.</p></div>';
    $("copyChallenge").addEventListener("click",async()=>{const ok=await copyText(blurb);$("copyChallenge").textContent=ok?"Link copied":"Copy failed"});
    $("retryChallenge").addEventListener("click",()=>{challengeStep=0;challengeScore=0;challengeLocked=false;renderChallenge()});
    return;
  }
  const q=challenge[challengeStep];
  root.innerHTML='<div class="progress-label">Question '+(challengeStep+1)+' of '+challenge.length+' · '+escape(q.channel)+'</div><div class="scenario"><p>'+escape(q.prompt)+'</p></div><div class="answer-row"><button class="btn primary" type="button" data-answer="legit">Legit</button><button class="btn outline" type="button" data-answer="scam">Scam</button></div><div id="challengeFeedback"></div>';
  root.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>answerChallenge(btn.dataset.answer)));
}

function answerChallenge(choice){
  if(challengeLocked)return;
  challengeLocked=true;
  const q=challenge[challengeStep],ok=choice===q.answer;
  if(ok)challengeScore+=1;
  $("challengeFeedback").innerHTML='<div class="feedback '+(ok?'ok':'bad')+'"><strong>'+(ok?'Correct.':'Not quite.')+'</strong> '+escape(q.why)+'</div><button class="btn primary" type="button" id="challengeNext" style="margin-top:14px">'+(challengeStep===challenge.length-1?'See score':'Next question')+'</button>';
  $("challengeNext").addEventListener("click",()=>{challengeStep+=1;challengeLocked=false;renderChallenge()});
}

function renderDrill(){
  const root=$("drillApp");
  if(drillStep<drillSteps.length){
    const step=drillSteps[drillStep];
    root.innerHTML='<div class="progress-label">Step '+(drillStep+1)+' of '+drillSteps.length+' · about 10 minutes with your team</div><div class="drill-step"><h3>'+escape(step.title)+'</h3><p>'+escape(step.body)+'</p><div class="owner-grid"><div><label for="drillNote">Notes or owners (optional)</label><textarea id="drillNote" rows="3" maxlength="240" placeholder="Who will do this, and by when?"></textarea></div></div><div class="share-row"><button class="btn primary" type="button" id="drillNext">'+(drillStep===drillSteps.length-1?'Finish and make certificate':'Next step')+'</button>'+(drillStep?'<button class="btn outline" type="button" id="drillBack">Back</button>':'')+'</div><p class="disclaimer">Tabletop rehearsal only. If a real incident is underway, stop and contact your authorized responder.</p></div>';
    $("drillNext").addEventListener("click",()=>{drillStep+=1;renderDrill()});
    if($("drillBack"))$("drillBack").addEventListener("click",()=>{drillStep-=1;renderDrill()});
    return;
  }
  root.innerHTML='<div class="drill-result"><h3>Drill complete. Put the names on a certificate.</h3><p>Save or print this for the team. It records practice, not a security certification.</p><div class="owner-grid"><div><label for="certTeam">Team or company name</label><input id="certTeam" maxlength="80" placeholder="North Shore Dental"></div><div><label for="certDate">Date</label><input id="certDate" type="date"></div></div><div class="share-row"><button class="btn primary" type="button" id="printCert">Print / save certificate</button><button class="btn outline" type="button" id="drillRestart">Run the drill again</button></div></div>';
  $("certDate").value=new Date().toISOString().slice(0,10);
  $("printCert").addEventListener("click",printCertificate);
  $("drillRestart").addEventListener("click",()=>{drillStep=0;renderDrill()});
}

function printCertificate(){
  const team=($("certTeam").value||"Our team").trim();
  const date=$("certDate").value||new Date().toLocaleDateString("en-CA");
  const box=$("printCertificate");
  box.hidden=false;
  box.innerHTML='<div class="confidential-watermark" aria-hidden="true"><span>CONFIDENTIAL · BRIEFING</span></div><p class="kicker">BREACHSTANCE PRACTICE CERTIFICATE</p><h1>Ransomware Monday Morning</h1><p>This certifies that <strong>'+escape(team)+'</strong> completed the 10-minute BreachStance team practice drill on <strong>'+escape(date)+'</strong>.</p><p>The team talked through first actions, contacts, continuity, communications, and recovery. This certificate records rehearsal. It is not a security certification, audit, or guarantee of protection.</p><p>Be ready before the breach. You\'ve got this.</p>';
  document.body.classList.add("print-certificate-mode");
  window.print();
  document.body.classList.remove("print-certificate-mode");
}

function applyCurrency(code){
  if(!prices[code])return;
  currency=code;
  try{localStorage.setItem("breachstance-currency-v1",code)}catch(e){}
  const p=prices[code];
  $("bizPrice").innerHTML=escape(p.amount)+'<span> '+escape(p.label)+'</span>';
  $("bizPriceAlt").textContent=p.alt;
  if($("waitPriceLine"))$("waitPriceLine").textContent=p.line+" · "+PLAN_COPY;
  document.querySelectorAll("[data-currency]").forEach(btn=>{
    const on=btn.dataset.currency===code;
    btn.classList.toggle("is-on",on);
    btn.setAttribute("aria-pressed",String(on));
  });
}

function waitlistMessage(){
  const name=($("waitName").value||"").trim();
  const email=($("waitEmail").value||"").trim();
  return "BreachStance Business early access request\nName/business: "+(name||"(not given)")+"\nEmail: "+email+"\nPreferred currency: "+currency+" ("+prices[currency].line+")\nPlan: "+PLAN_COPY+"\nSite: https://breachstance.com\nNo payment collected.";
}

function validEmail(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}

function setupWaitlist(){
  try{
    const saved=JSON.parse(localStorage.getItem("breachstance-waitlist-v1")||"null");
    if(saved&&saved.email){$("waitName").value=saved.name||"";$("waitEmail").value=saved.email;if(saved.currency&&prices[saved.currency])applyCurrency(saved.currency);showWaitConfirm(saved)}
  }catch(e){}
  $("waitSubmit").addEventListener("click",()=>{
    const email=($("waitEmail").value||"").trim();
    if(!validEmail(email)){$("waitEmail").focus();$("waitEmail").setCustomValidity("Enter a valid email");$("waitEmail").reportValidity();return}
    $("waitEmail").setCustomValidity("");
    const record={name:($("waitName").value||"").trim(),email,currency,savedAt:new Date().toISOString()};
    try{localStorage.setItem("breachstance-waitlist-v1",JSON.stringify(record))}catch(e){}
    showWaitConfirm(record);
  });
  $("waitCopy").addEventListener("click",async()=>{const ok=await copyText(waitlistMessage());$("waitCopy").textContent=ok?"Copied":"Copy failed"});
}

function showWaitConfirm(record){
  $("waitConfirm").hidden=false;
  const chosen=prices[record.currency]||prices[currency];
  $("waitConfirmText").textContent="Thanks"+(record.name?", "+record.name:"")+". We saved "+record.email+" in this browser for the Business waitlist at "+chosen.line+" ("+PLAN_COPY+"). Copy the request or open your email app if you want a copy outside this device.";
  $("waitMail").href="mailto:?subject="+encodeURIComponent("BreachStance early access")+"&body="+encodeURIComponent(waitlistMessage());
}

function setupNav(){
  const toggle=$("navToggle"),nav=$("siteNav");
  toggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.textContent=open?"Close":"Menu";
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("is-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="Menu";
  }));
}

function handleHash(){
  const hash=location.hash||"";
  if(hash.startsWith("#check-"))openCheck(hash.slice(7),false);
}

document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.open,true)));
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.tab,false)));
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  filter=b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("is-on",x===b));
  renderTracker();
}));
document.querySelectorAll("[data-currency]").forEach(b=>b.addEventListener("click",()=>applyCurrency(b.dataset.currency)));
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeCheck));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("checkModal").hidden)closeCheck()});
window.addEventListener("hashchange",handleHash);

$("resetBtn").addEventListener("click",()=>{if(confirm("Clear all saved checklist progress in this browser?")){memory={};save();sync();render()}});
$("printBtn").addEventListener("click",()=>{
  let report=document.createElement("div");report.className="print-only";
  const list=(ls,prefix)=>'<ol>'+ls.map((row,i)=>'<li><strong>'+(memory[prefix+":"+i]?"[Done] ":"[ ] ")+escape(row[0])+'</strong> — '+escape(row[1])+'</li>').join("")+'</ol>';
  report.innerHTML='<h2>BreachStance | Cyber incident playbook</h2><p>Prepared '+escape(new Date().toLocaleDateString("en-CA"))+'. Guidance only; contact authorized IT/security personnel during incidents. Keep this copy secure. Do not store credentials here.</p><h3>Prepare</h3>'+list(items.prepare,"prepare")+'<h3>Respond — '+escape(scenarios[incident].name)+'</h3>'+list(scenarios[incident].steps,"respond-"+incident)+'<h3>Recover</h3>'+list(items.recover,"recover")+'<h3>Resources</h3><p>NIST: csrc.nist.gov/Projects/incident-response<br>CISA: cisa.gov/stopransomware/ransomware-guide<br>Canada: cyber.gc.ca/en/incident-management<br>US fraud: ic3.gov<br>SamChuck Risk: samchuckrisk.com/cybersecurity</p>';
  document.querySelector(".workspace").append(report);window.print();report.remove();
});

setupNav();
setupWaitlist();
applyCurrency(currency);
renderTracker();
renderScore();
renderChallenge();
renderDrill();
sync();
render();
handleHash();
})();
