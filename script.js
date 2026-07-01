
const text=`Bugün gökyüzü biraz daha mavi...

Çünkü senin gülüşün değmiş güne.

Bir umut gibi doğmuşsun hayata,

Sevgi bırakmışsın dokunduğun her güne...`;

let i=0;

function type(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,45);

}

}

type();

function showWish(){

document.getElementById("wish").style.display="block";

fireworks();

}

for(let i=0;i<40;i++){

let h=document.createElement("div");

h.innerHTML="❤️";

h.className="heart";

h.style.left=Math.random()*100+"vw";

h.style.animationDuration=(5+Math.random()*6)+"s";

h.style.fontSize=(20+Math.random()*30)+"px";

document.body.appendChild(h);

}

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

function fireworks(){

for(let i=0;i<150;i++){

ctx.beginPath();

ctx.arc(

Math.random()*canvas.width,

Math.random()*canvas.height,

Math.random()*4,

0,

Math.PI*2

);

ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

}

}
