(()=> {
  const $ = id => document.getElementById(id);
  const icon = (name) => {
    const paths = {
      arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
      activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(paths[name]||paths.activity)+'</svg>';
  };
  let loadOn = false, range = "1H", eventCount = 3, energy = 42.8;
  const points = Array.from({length:25},(_,i)=>12+Math.sin(i*.73)*3.2+Math.cos(i*.31)*2.1+(i%5)*.35);
  const fmtTime = () => new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
  const updateStamp = () => { $("last-update").textContent = fmtTime(); };
  function renderChart() {
    const values = range==="1H" ? points : range==="6H" ? points.map((v,i)=>v+Math.sin(i*.4)*2) : points.map((v,i)=>v+Math.cos(i*.23)*3);
    const coords = values.map((v,i)=>[i/(values.length-1)*720,195-v/32*180]);
    const line = coords.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
    $("chart-line").setAttribute("d",line);
    $("chart-area").setAttribute("d",line+" L720 195 L0 195 Z");
    $("chart-range-label").textContent = range==="1H"?"LAST 60 MINUTES":range==="6H"?"LAST 6 HOURS":"LAST 24 HOURS";
    const labels = range==="1H"?["60 MIN AGO","45 MIN","30 MIN","15 MIN","NOW"]:range==="6H"?["6H AGO","4.5H","3H","1.5H","NOW"]:["24H AGO","18H","12H","6H","NOW"];
    document.querySelectorAll(".chart-x-labels span").forEach((el,i)=>el.textContent=labels[i]);
  }
  function renderState() {
    const state = loadOn?"ON":"OFF";
    $("reported-state").textContent=state;
    $("load-state-text").textContent=state;
    $("load-state-indicator").classList.toggle("is-on",loadOn);
    $("load-on").disabled=loadOn;
    $("load-off").disabled=!loadOn;
  }
  function addActivity(title,detail) {
    const row=document.createElement("div"); row.className="activity-row";
    const mark=document.createElement("span"); mark.className="activity-mark"; mark.setAttribute("aria-hidden","true"); mark.innerHTML=icon("activity");
    const copy=document.createElement("div");
    const strong=document.createElement("strong"); strong.textContent=title;
    const small=document.createElement("small"); small.textContent=detail;
    copy.append(strong,small);
    const time=document.createElement("time"); time.textContent="NOW";
    const tag=document.createElement("span"); tag.className="activity-tag"; tag.textContent="DEMO";
    row.append(mark,copy,time,tag); $("activity-list").prepend(row);
    eventCount++; $("activity-count").textContent=String(eventCount).padStart(2,"0")+" EVENTS";
  }
  function notify(message) {
    const toast=$("toast"); toast.textContent=message; toast.classList.add("show");
    window.clearTimeout(notify.timer); notify.timer=window.setTimeout(()=>toast.classList.remove("show"),2600);
  }
  function setLoad(next) {
    if(loadOn===next)return; loadOn=next; renderState();
    const action=next?"ON":"OFF";
    $("command-feedback").textContent="DEMO COMMAND · OUTPUT "+action+" · SIMULATED ONLY";
    addActivity("Demo load switched "+action.toLowerCase(),"Local simulated state changed · no device command sent");
    notify("Demo output set to "+action+". No physical device was controlled.");
  }
  $("load-on").addEventListener("click",()=>setLoad(true));
  $("load-off").addEventListener("click",()=>setLoad(false));
  document.querySelectorAll(".range-tab").forEach(button=>button.addEventListener("click",()=>{
    range=button.dataset.range;
    document.querySelectorAll(".range-tab").forEach(item=>item.classList.toggle("active",item===button));
    renderChart();
  }));
  const themeButton=$("theme-toggle");
  const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
  const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>';
  function syncThemeIcon(){
    const light=document.body.classList.contains("light-theme");
    themeButton.innerHTML=light?moon:sun;
    themeButton.setAttribute("aria-label",light?"Switch to dark theme":"Switch to light theme");
    themeButton.title=light?"Switch to dark theme":"Switch to light theme";
  }
  themeButton.addEventListener("click",()=>{
    document.body.classList.toggle("light-theme");
    const light=document.body.classList.contains("light-theme");
    try{localStorage.setItem("voltix-theme",light?"light":"dark")}catch(_){}
    syncThemeIcon();
  });
  try{if(localStorage.getItem("voltix-theme")==="light")document.body.classList.add("light-theme")}catch(_){}
  syncThemeIcon();
  const menu=$("app-menu-toggle"),sidebar=$("app-sidebar");
  menu.addEventListener("click",()=>{
    const open=sidebar.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(open));
    menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  document.querySelectorAll(".app-nav-link").forEach(link=>link.addEventListener("click",()=>{
    sidebar.classList.remove("open"); menu.setAttribute("aria-expanded","false"); menu.setAttribute("aria-label","Open navigation");
  }));
  renderChart(); renderState(); updateStamp();
  window.setInterval(()=>{
    const voltage=12.02+Math.random()*.16;
    const current=loadOn?.95+Math.random()*.2:0;
    const power=voltage*current;
    energy+=power/3600*5;
    $("voltage").textContent=voltage.toFixed(2);
    $("current").textContent=current.toFixed(2);
    $("power").textContent=power.toFixed(2);
    $("energy").textContent=energy.toFixed(2);
    updateStamp();
  },5000);
})();