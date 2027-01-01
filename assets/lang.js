(function(){var h=document.documentElement,s;try{s=localStorage.getItem("lang")}catch(e){}
function set(l){h.classList.toggle("tr",l==="tr");h.lang=l}
set(s||(/^tr/i.test(navigator.language||"")?"tr":"en"));
document.addEventListener("click",function(e){if(!e.target.closest(".lang"))return;var l=h.classList.contains("tr")?"en":"tr";set(l);try{localStorage.setItem("lang",l)}catch(x){}})})();
