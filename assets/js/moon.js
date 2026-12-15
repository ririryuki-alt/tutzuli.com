
(function(){var syn=29.530588853,ref=Date.UTC(2000,0,6,18,14)/864e5,now=Date.now()/864e5,age=((now-ref)%syn+syn)%syn,ill=(1-Math.cos(2*Math.PI*age/syn))/2;
document.querySelectorAll("[data-moon]").forEach(function(el){var s=(age<syn/2?1:-1)*(1-ill)*el.offsetWidth*.9;el.style.setProperty("--shadow",s.toFixed(1));});
var t=document.querySelector("[data-moon-text]");if(t)t.textContent="月齢 "+age.toFixed(1)+"。照らされているのは、およそ"+Math.round(ill*100)+"%です。";})();
