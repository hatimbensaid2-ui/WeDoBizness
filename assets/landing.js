/* Landing pages: mobile menu and the booking calendar. The calendar loads when the visitor gets near it. */
(function(){
  var ham=document.getElementById("hamburger"),mm=document.getElementById("mobileMenu");
  if(ham&&mm){
    var set=function(open){mm.classList.toggle("open",open);ham.classList.toggle("open",open);ham.setAttribute("aria-expanded",open?"true":"false");};
    ham.addEventListener("click",function(){set(!mm.classList.contains("open"));});
    mm.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){set(false);});});
  }
  var el=document.querySelector(".calendly-inline-widget"),started=false;
  if(!el)return;
  function start(){
    if(started||window.matchMedia("(max-width: 600px)").matches)return;
    started=true;
    var css=document.createElement("link");css.rel="stylesheet";css.href="https://assets.calendly.com/assets/external/widget.css";document.head.appendChild(css);
    /* The widget script finds .calendly-inline-widget[data-url] by itself once it loads. */
    var s=document.createElement("script");s.src="https://assets.calendly.com/assets/external/widget.js";s.async=true;document.body.appendChild(s);
  }
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting;})){start();if(started)io.disconnect();}},{rootMargin:"1200px 0px"});
    io.observe(el.parentElement);
  }else start();
})();
