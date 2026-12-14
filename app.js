
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem("kh_"+k))}catch(e){return null}}localStorage.setItem("kh_"+k,JSON.stringify(v))}
window.KH={store:store,$:$,$$:$$};
KH.money=function(n){return "৳"+Math.round(n).toLocaleString("en-IN")};
KH.fmtDate=function(iso){var d=new Date(iso);return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};
KH.hash=function(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")};
KH.user=function(){return store("session")};
KH.donations=function(){return store("donations")||[]};
KH.extraRaised=function(id){return KH.donations().filter(function(d){return d.causeId===id}).reduce(function(a,d){return a+d.amount},0)};
KH.cause=function(id){var c=(window.KH_CAUSES||[]).filter(function(x){return x.id===id})[0];if(!c)return null;var copy=Object.assign({},c);copy.raised=c.raised+KH.extraRaised(id);copy.donors=c.donors+KH.donations().filter(function(d){return d.causeId===id}).length;return copy};
KH.allCauses=function(){return (window.KH_CAUSES||[]).map(function(c){return KH.cause(c.id)})};
KH.saved=function(){return store("saved")||[]};
KH.toggleSave=function(id,btn){var s=KH.saved();var i=s.indexOf(id);if(i>=0){s.splice(i,1);KH.toast("Removed from your saved causes")}else{s.push(id);KH.toast("Saved — find it in your dashboard ♥")}store("saved",s);if(btn)btn.classList.toggle("on",i<0);return i<0};
KH.toast=function(msg,type){var w=$(".toastwrap");if(!w){w=document.createElement("div");w.className="toastwrap";document.body.appendChild(w)}var t=document.createElement("div");t.className="toast"+(type==="error"?" error":"");t.textContent=msg;w.appendChild(t);setTimeout(function(){t.style.opacity="0";t.style.transition=".4s";setTimeout(function(){t.remove()},420)},3800)};
KH.pct=function(c){return Math.min(100,Math.round(c.raised/c.goal*100))};
KH.card=function(c){var p=KH.pct(c);var saved=KH.saved().indexOf(c.id)>=0;
return '<article class="card"><div class="thumb"><a href="cause.html?id='+c.id+'"><img src="'+c.img+'" alt="'+c.title+'"></a><span class="catbadge">'+c.cat+'</span>'+(c.urgent?'<span class="urgent">Urgent</span>':'')+'<button class="wish'+(saved?" on":"")+'" data-save="'+c.id+'" aria-label="Save cause">♥</button></div>'+
'<div class="body"><h3><a href="cause.html?id='+c.id+'">'+c.title+'</a></h3><div class="meta"><span>📍 '+c.loc+'</span><span>👥 '+c.donors.toLocaleString()+' donors · ⏳ '+c.days+' days left</span></div>'+
'<div class="bar"><i style="width:'+p+'%"></i></div><div class="prow"><b>'+KH.money(c.raised)+' raised</b><span>'+p+'% of '+KH.money(c.goal)+'</span></div>'+
'<div class="cardfoot"><span class="pill amber">'+KH.money(c.per)+' = 1 of '+c.unit.split(" ").slice(0,2).join(" ")+'…</span><a class="btn small" href="donate.html?cause='+c.id+'">Donate</a></div></div></article>'};
KH.impactText=function(amount,freq){var a=+amount||0;if(a>=30000)return "rebuilds a flood-safe home for a family";if(a>=7000)return "delivers a fitted wheelchair and home ramp";if(a>=3000)return "keeps a girl in school for a full year";if(a>=1500)return "funds a month of home care for an elder";if(a>=600)return "gives a family a winter warmth bundle";if(a>=300)return "puts a complete school kit in a child's hands";if(a>=120)return "serves hot lunches to "+Math.max(1,Math.floor(a/120))+" neighbours";return "every taka goes straight to the front line"};
KH.validate=function(form){var ok=true;$$(".field",form).forEach(function(f){var inp=f.querySelector("input,select,textarea");if(!inp)return;var v=(inp.value||"").trim();var bad=false;
 if(inp.hasAttribute("required")&&!v)bad=true;
 if(!bad&&inp.type==="email"&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))bad=true;
 if(!bad&&inp.dataset.min&&v.length<+inp.dataset.min)bad=true;
 if(!bad&&inp.dataset.match){var o=document.getElementById(inp.dataset.match);if(o&&o.value!==v)bad=true}
 f.classList.toggle("invalid",bad);if(bad)ok=false});
 if(!ok)KH.toast("Please fix the highlighted fields","error");return ok};
function initChrome(){
 var theme=store("theme")||"light";document.documentElement.setAttribute("data-theme",theme);
 var tb=$("#themeBtn");if(tb){tb.textContent=theme==="dark"?"☀️":"🌙";tb.onclick=function(){theme=theme==="dark"?"light":"dark";store("theme",theme);document.documentElement.setAttribute("data-theme",theme);tb.textContent=theme==="dark"?"☀️":"🌙"}};
 var burger=$("#burger");if(burger)burger.onclick=function(){$("#mainNav").classList.toggle("open")};
 var auth=$("#authArea");var u=KH.user();
 if(auth){if(u){auth.innerHTML='<a class="btn ghost small" href="dashboard.html">👤 '+u.name.split(" ")[0]+'</a>'}else{auth.innerHTML='<a class="btn ghost small authbtns" href="login.html">Log in</a>'}}
 $$("[data-save]").forEach(function(b){b.onclick=function(ev){ev.preventDefault();KH.toggleSave(b.getAttribute("data-save"),b)}});
 $$("form.news").forEach(function(f){f.onsubmit=function(ev){ev.preventDefault();var em=f.querySelector("input").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){KH.toast("Please enter a valid email address","error");return}var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);f.reset();KH.toast("Welcome aboard — one hopeful email a month 💌")}});
 $$(".accord button").forEach(function(b){b.onclick=function(){b.parentElement.classList.toggle("open");b.querySelector("span").textContent=b.parentElement.classList.contains("open")?"−":"+"}});
 var counters=$$("[data-count]");
 if(counters.length&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var target=+e.target.dataset.count;var suf=e.target.dataset.suffix||"";var start=null;function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1600);e.target.textContent=Math.round(target*p).toLocaleString("en-IN")+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.4});counters.forEach(function(c){io.observe(c)})}
}
document.addEventListener("DOMContentLoaded",initChrome);
KH.refreshChrome=initChrome;
})();
