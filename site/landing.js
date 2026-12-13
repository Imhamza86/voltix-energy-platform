(()=> {
  const trigger=document.getElementById("menu-trigger");
  const menu=document.getElementById("mobile-menu");
  if(trigger&&menu){
    const close=()=>{
      trigger.setAttribute("aria-expanded","false");
      trigger.setAttribute("aria-label","Open navigation");
      menu.hidden=true;
      document.body.classList.remove("menu-open");
    };
    const open=()=>{
      trigger.setAttribute("aria-expanded","true");
      trigger.setAttribute("aria-label","Close navigation");
      menu.hidden=false;
      document.body.classList.add("menu-open");
    };
    trigger.addEventListener("click",()=>trigger.getAttribute("aria-expanded")==="true"?close():open());
    menu.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));
    document.addEventListener("keydown",event=>{if(event.key==="Escape")close()});
    document.addEventListener("click",event=>{
      if(trigger.getAttribute("aria-expanded")==="true"&&!menu.contains(event.target)&&!trigger.contains(event.target))close();
    });
    window.addEventListener("resize",()=>{if(window.innerWidth>780)close()});
  }

  const revealItems=document.querySelectorAll("[data-reveal]");
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if("IntersectionObserver" in window&&!reduceMotion){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealItems.forEach(item=>observer.observe(item));
  }else{
    revealItems.forEach(item=>item.classList.add("is-visible"));
  }

  const anchors=[...document.querySelectorAll('.desktop-nav a[href^="#"],.mobile-menu a[href^="#"]')];
  const sections=anchors.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if("IntersectionObserver" in window&&sections.length){
    const activeObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          anchors.forEach(link=>{
            const active=link.getAttribute("href")==="#"+entry.target.id;
            if(active)link.setAttribute("aria-current","location");
            else link.removeAttribute("aria-current");
          });
        }
      });
    },{rootMargin:"-30% 0px -60% 0px"});
    sections.forEach(section=>activeObserver.observe(section));
  }
})();