const LINK="https://t.me/+zt-fhc3n3ywyMWQ1";

let sec=05;

const counter=document.getElementById("count");

const timer=setInterval(()=>{

sec--;

counter.innerHTML=sec;

if(sec<=0){

clearInterval(timer);

window.location.href=LINK;

}

},1000);

function joinTelegram(btn){

clearInterval(timer);

btn.classList.add("active");

setTimeout(()=>{

window.location.href=LINK;

},250);

}
