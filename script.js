// =========================
// Typing Effect
// =========================

const text =
"Welcome Mani 💜\nThis website is specially dedicated to my best friend.";

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,70);

}

}

typing();


// =========================
// Floating Hearts
// =========================

function createHeart(){

const heart = document.createElement("div");

heart.innerHTML = ["💜","🤍","❤️","💖"][Math.floor(Math.random()*4)];

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="100vh";
heart.style.fontSize=(20+Math.random()*25)+"px";
heart.style.opacity="0.8";
heart.style.pointerEvents="none";
heart.style.zIndex="-1";

document.body.appendChild(heart);

let pos=100;

const move=setInterval(()=>{

pos--;

heart.style.top=pos+"vh";

heart.style.transform=`rotate(${pos*4}deg)`;

if(pos<-10){

clearInterval(move);

heart.remove();

}

},30);

}

setInterval(createHeart,700);


// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// =========================
// Fade Animation
// =========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade");

}

});

});

document.querySelectorAll(".card,.timeline-item,.gallery img").forEach(el=>{

observer.observe(el);

});
// ===========================
// Gift Box Surprise
// ===========================

const gift=document.querySelector(".gift");
const message=document.querySelector(".message");

if(gift){

gift.addEventListener("click",()=>{

gift.style.transform="scale(1.3) rotate(20deg)";

setTimeout(()=>{

message.style.display="block";

message.innerHTML=`
<h2>💜 Surprise 💜</h2>

<p>
Dear Mani,<br><br>

Thank you for being my best friend.
Life is more beautiful because you are in it.

No matter where life takes us,
our friendship will always remain special.

🤝 Forever Friends 🤍
</p>
`;

confetti();

},500);

});

}


// ===========================
// Friendship Quotes
// ===========================

const quotes=[

"True friendship never fades. 💜",

"Friends by chance, Best friends by choice.",

"Every memory with you is priceless.",

"You are my safe place.",

"Forever means our friendship."

];

const quote=document.getElementById("quote");

if(quote){

let q=0;

setInterval(()=>{

quote.innerHTML=quotes[q];

q++;

if(q==quotes.length){

q=0;

}

},3000);

}


// ===========================
// Friendship Counter
// ===========================

const startDate=new Date("2024-01-01");

const today=new Date();

const days=Math.floor(

(today-startDate)/(1000*60*60*24)

);

const counter=document.getElementById("days");

if(counter){

counter.innerHTML=days+" Days Together 💜";

}


// ===========================
// Confetti
// ===========================

function confetti(){

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.innerHTML=["💜","🤍","❤️","💖","✨"][Math.floor(Math.random()*5)];

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-50px";

c.style.fontSize=(15+Math.random()*20)+"px";

c.style.pointerEvents="none";

document.body.appendChild(c);

let y=-50;

const fall=setInterval(()=>{

y+=5;

c.style.top=y+"px";

c.style.transform=`rotate(${y*4}deg)`;

if(y>window.innerHeight){

clearInterval(fall);

c.remove();

}

},20);

}

}
// ===========================
// Background Music
// ===========================

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

if(musicBtn && music){

musicBtn.onclick=()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🔊 Music ON";

}else{

music.pause();

musicBtn.innerHTML="🔇 Music OFF";

}

};

}


// ===========================
// Welcome Popup
// ===========================

window.onload=()=>{

setTimeout(()=>{

alert("💜 Welcome Mani 💜\n\nThis website was made especially for you.\nEnjoy every moment! 😊");

},1000);

};


// ===========================
// Mouse Ripple Effect
// ===========================

document.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

ripple.style.position="fixed";

ripple.style.left=e.clientX+"px";

ripple.style.top=e.clientY+"px";

ripple.style.width="20px";

ripple.style.height="20px";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,105,180,.7)";

ripple.style.pointerEvents="none";

ripple.style.transform="translate(-50%,-50%)";

ripple.style.animation="ripple .8s linear";

document.body.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},800);

});


// ===========================
// Shooting Stars
// ===========================

function shootingStar(){

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top="-30px";

star.style.fontSize="25px";

star.style.pointerEvents="none";

document.body.appendChild(star);

let x=parseFloat(star.style.left);

let y=-30;

const fly=setInterval(()=>{

x+=4;

y+=8;

star.style.left=x+"px";

star.style.top=y+"px";

if(y>window.innerHeight){

clearInterval(fly);

star.remove();

}

},20);

}

setInterval(shootingStar,3000);


// ===========================
// Random Title Change
// ===========================

const titles=[

"💜 Dear Mani",

"🤍 Forever Friends",

"❤️ Best Friend",

"✨ You Are Special"

];

let t=0;

setInterval(()=>{

document.title=titles[t];

t++;

if(t==titles.length){

t=0;

}

},4000);


// ===========================
// Console Message
// ===========================

console.log("%cDear Mani 💜","font-size:28px;color:#ff4fd8;font-weight:bold;");

console.log("Made with ❤️ by Leela");
