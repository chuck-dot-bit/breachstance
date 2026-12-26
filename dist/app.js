(() => {
"use strict";
const items = {
prepare:[
["Name an incident lead and backup","Agree who can initiate response, make business decisions and contact providers."],
["Keep a trusted contact sheet offline","Record IT/security support, bank, leadership, insurer and counsel in a secure offline copy."],
["Identify business-critical assets","List critical applications, devices, vendors and business processes; prioritize safety and continuity."],
["Enable strong authentication","Require MFA for email, administration and remote access; prefer phishing-resistant methods where supported."],
["Confirm tested backups","Verify isolated or protected backups and rehearse restoring critical information."],
["Patch and restrict access","Establish regular updates, remove unused accounts and give people only required access."],
["Verify sensitive requests independently","Use known numbers and independent approval for payment changes, account resets and urgent executive requests."],
["Rehearse a tabletop exercise","Practice a ransomware, account compromise or impersonation scenario; assign corrective actions."]
],
recover:[
["Agree on a safe restoration sequence","Have the authorized technical team confirm containment and prioritize critical services."],
["Restore from verified clean sources","Use trusted backups and responder-approved rebuilding procedures; test before reconnecting."],
["Secure identities and access","With IT, review affected accounts, revoke compromised access and strengthen authentication."],
["Communicate and document","Coordinate accurate staff, customer and partner messages; confirm reporting obligations with counsel."],
["Review business impact and unresolved risks","Document interrupted operations, recovery decisions, evidence locations and outstanding issues."],
["Run an after-action review","Identify root causes where possible, assign owners and dates, and revise the protocol."]
]};
const scenarios={
ransomware:{name:"Ransomware or locked files",description:"Unexpected encryption, ransom demand or rapid loss of file access.",steps:[
["Activate your emergency contacts","Use a known-clean device or phone to reach authorized IT/security support. Tell them what you observed."],
["Coordinate isolation of affected systems","Work with your responder to disconnect affected equipment from networks if safe. Avoid indiscriminate shutdowns; protect life-safety and essential services."],
["Preserve potential evidence","Do not wipe, reinstall or run unapproved tools. Save observations securely and let responders collect technical evidence."],
["Protect backups and critical operations","Have IT verify separation of backup systems and assess which essential services must be maintained."],
["Escalate, assess and report","Contact counsel, insurer and the appropriate authorities as advised. Do not negotiate or pay without qualified guidance."]]},
email:{name:"Email or account takeover",description:"Suspicious login, unexpected email rules or messages sent without authorization.",steps:[
["Reach IT from a trusted device","Avoid the suspected account and use a verified phone number or other independent communications channel."],
["Ask authorized administrators to contain access","Have them secure the account, revoke suspicious sessions and review related accounts, sign-in logs, rules and permissions."],
["Check for payment or data exposure","Notify finance if payment instructions were altered; use known contacts to verify outstanding transactions."],
["Preserve messages and logs","Keep relevant metadata and times through authorized channels. Avoid deleting suspicious content until advised."],
["Coordinate reporting and recovery","Work with responders, affected partners and counsel to assess the scope and appropriate notifications."]]},
fraud:{name:"AI impersonation or payment fraud",description:"An urgent, unusual call, video, email or message requests money, credentials or confidential information.",steps:[
["Stop the requested action","Do not transfer funds, share credentials, or disclose sensitive information until independently verified."],
["Verify using a known contact route","Call the person or organization on a pre-existing trusted number. Require normal second-person approval."],
["If funds moved, contact the bank immediately","Use the bank's official contact details, ask about a transfer recall, and follow its fraud procedures."],
["Preserve records securely","Keep message, transfer and caller details for authorized investigators. Don't send evidence to unknown parties."],
["Escalate and report","Inform finance, security, counsel and applicable fraud-reporting authorities; alert impacted partners as appropriate."]]},
leak:{name:"Suspected data exposure",description:"An unauthorized disclosure, suspicious sharing link, or possible theft of information.",steps:[
["Notify your authorized IT/security and privacy lead","Use a trusted contact method. Describe what is known without forwarding sensitive data unnecessarily."],
["Contain unauthorized access with IT","Have administrators secure exposed services or sharing permissions while preserving relevant records."],
["Preserve records","Record times and observations; ensure relevant logs and access history remain available to responders."],
["Assess affected information and people","Let qualified responders establish the scope; consult counsel on privacy and contractual notification obligations."],
["Coordinate approved communications","Use verified recipients and accurate facts. Protect potentially affected people from further disclosure."]]},
unknown:{name:"Something suspicious / not sure",description:"An unexplained alert, device behavior or possible compromise.",steps:[
["Pause unusual activity","Don't click new prompts, approve requests, download tools, or continue sensitive work on a suspected device."],
["Contact authorized IT/security","Use a known-clean device or phone and explain what happened. Do not trust contact information in a suspicious message."],
["Follow responder-led containment","Do not make broad network or device changes without assessing safety and operational implications."],
["Preserve observations","Note what you saw and when; keep potential evidence in an approved secure location."],
["Agree on next steps","Ask the responder to help determine scope, notification needs and a recovery path."]]}
};
let phase="prepare", incident="ransomware", memory={};
try{memory=JSON.parse(localStorage.getItem("breachstance-checks-v1")||"{}")||{};if(typeof memory!=="object"||Array.isArray(memory))memory={}}catch(e){memory={}}
const $=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const count=(prefix,n)=>Array.from({length:n},(_,i)=>!!memory[prefix+":"+i]).filter(Boolean).length;
function save(){try{localStorage.setItem("breachstance-checks-v1",JSON.stringify(memory));}catch(e){}}
function sync(){const p=count("prepare",8),r=count("recover",6);$("heroProgress").textContent=p;$("heroBar").style.width=p/8*100+"%";$("prepareCount").textContent=p+"/8";$("recoverCount").textContent=r+"/6";}
function tasks(list,prefix){return '<div class="tasks">'+list.map(([title,desc],i)=>{const k=prefix+":"+i;return '<label class="task '+(memory[k]?'done':'')+'"><input type="checkbox" data-key="'+k+'" '+(memory[k]?'checked':'')+'><span><strong>'+escape(title)+'</strong><small>'+escape(desc)+'</small></span></label>'}).join("")+'</div>'}
function render(){
document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===phase)));
let panel=$("panel");
if(phase==="respond"){let sc=scenarios[incident],n=count("respond-"+incident,sc.steps.length);
panel.innerHTML='<div class="panel-head"><div><h3>Response mode</h3><p>Use this as a decision-support checklist alongside your authorized incident response team.</p></div><span class="status">'+n+'/'+sc.steps.length+' done</span></div><div class="alert-box"><strong>Suspected active attack?</strong> Use a known-clean device or trusted phone to contact your security/IT responder first. If there is an immediate risk to people or essential safety systems, follow emergency procedures.</div><div class="incident-select"><label for="incident">What are you experiencing?</label><select id="incident">'+Object.entries(scenarios).map(([k,s])=>'<option value="'+k+'" '+(k===incident?'selected':'')+'>'+escape(s.name)+'</option>').join("")+'</select><p class="micro" style="color:#647384;margin:0">'+escape(sc.description)+'</p></div>'+tasks(sc.steps,"respond-"+incident);
$("incident").addEventListener("change",e=>{incident=e.target.value;render();$("incident").focus()});
}else{let list=items[phase],n=count(phase,list.length),pre=phase==="prepare";panel.innerHTML='<div class="panel-head"><div><h3>'+(pre?'Readiness checklist':'Recovery checklist')+'</h3><p>'+(pre?'Mark each control only when it is actually in place. Progress is not a security rating.':'Work through restoration with your incident responders; do not reconnect systems just because a checklist is complete.')+'</p></div><span class="status">'+n+'/'+list.length+' done</span></div><div class="track" aria-label="Checklist completion"><i style="width:'+n/list.length*100+'%"></i></div>'+tasks(list,phase)}
panel.querySelectorAll("input[data-key]").forEach(input=>input.addEventListener("change",e=>{let k=e.target.dataset.key;memory[k]=e.target.checked;save();sync();render();const next=Array.from($("panel").querySelectorAll("input")).find(x=>x.dataset.key===k);if(next)next.focus()}));
}
function open(p,scroll){phase=p;render();if(scroll)document.getElementById("workspace").scrollIntoView({behavior:"smooth",block:"start"})}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.open,true)));
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.tab,false)));
$("resetBtn").addEventListener("click",()=>{if(confirm("Clear all demo checklist progress in this browser?")){memory={};save();sync();render()}});
$("planBtn").addEventListener("click",()=>{$("planNote").hidden=false;$("planNote").scrollIntoView({behavior:"smooth",block:"nearest"});});
$("printBtn").addEventListener("click",()=>{let report=document.createElement("div");report.className="print-only";const list=(ls,prefix)=>'<ol>'+ls.map(([a,b],i)=>'<li><strong>'+(memory[prefix+":"+i]?"[Done] ":"[ ] ")+escape(a)+'</strong> — '+escape(b)+'</li>').join("")+'</ol>';report.innerHTML='<h2>BreachStance | Cyber incident playbook</h2><p>Prepared '+escape(new Date().toLocaleDateString())+'. Demo guidance only; contact authorized IT/security personnel during incidents. Keep this copy secure. Do not store credentials here.</p><h3>Prepare</h3>'+list(items.prepare,"prepare")+'<h3>Respond — '+escape(scenarios[incident].name)+'</h3>'+list(scenarios[incident].steps,"respond-"+incident)+'<h3>Recover</h3>'+list(items.recover,"recover")+'<h3>Resources</h3><p>NIST: csrc.nist.gov/Projects/incident-response<br>CISA: cisa.gov/stopransomware/ransomware-guide<br>Canada: cyber.gc.ca/en/incident-management<br>US fraud: ic3.gov</p>';document.querySelector(".workspace").append(report);window.print();report.remove();});
sync();render();
})();
