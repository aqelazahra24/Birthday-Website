/* ==========================================
        BIRTHDAY WEBSITE V4
========================================== */

let currentPage = 0;

const pages = document.querySelectorAll(".page");

const intro = document.getElementById("intro");
const introBtn = document.getElementById("introBtn");

const loading = document.getElementById("loading");
const countdown = document.getElementById("countdown");

const music = document.getElementById("music");
const paperSound = document.getElementById("paperSound");

const envelope = document.getElementById("envelope");

let countdownNumber = 3;

/* ==========================================
        INTRO
========================================== */

introBtn.addEventListener("click", () => {

    intro.classList.add("fade-out");

    setTimeout(() => {

        intro.style.display = "none";

        startLoading();

    },800);

});

/* ==========================================
        LOADING
========================================== */

function startLoading(){

    loading.style.display = "flex";

    countdown.innerHTML = countdownNumber;

    const timer = setInterval(() => {

        countdownNumber--;

        if(countdownNumber > 0){

            countdown.innerHTML = countdownNumber;

        }else{

            clearInterval(timer);

            countdown.innerHTML = "🤍";

            setTimeout(() => {

                loading.classList.add("fade-out");

            },1000);

            setTimeout(() => {

                loading.style.display = "none";

                showPage(0);

                startMusic();

                createFlowers();

                createHearts();

                createShootingStar();

            },1800);

        }

    },1000);

}

/* ==========================================
        MUSIC
========================================== */

function startMusic(){

    if(!music) return;

    music.volume = 0;

    music.play();

    let volume = 0;

    const fade = setInterval(() => {

        volume += 0.02;

        music.volume = volume;

        if(volume >= 0.35){

            clearInterval(fade);

        }

    },200);

}

/* ==========================================
        PAGE
========================================== */

function showPage(index){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    currentPage = index;

    if(pages[index]){

        pages[index].classList.add("active");

    }

}
/* ==========================================
        OPEN ENVELOPE
========================================== */

const openGift = document.getElementById("openGift");

if(openGift){

    openGift.addEventListener("click", openEnvelope);

}

function openEnvelope(){

    if(paperSound){

        paperSound.currentTime = 0;
        paperSound.play();

    }

    envelope.classList.add("open");

    setTimeout(()=>{

        showPage(1);

    },1800);

}

/* ==========================================
        MEMORY POPUP
========================================== */

const popup = document.getElementById("memoryPopup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");

const memories = {

1:{
title:"Our First Moment 🤍",
text:"Ini adalah hari pertama kita berfoto bersama. Mungkin saat itu kita belum tahu kalau momen sederhana ini akan menjadi awal dari begitu banyak kenangan indah yang kita ciptakan bersama. Sampai sekarang, foto ini selalu mengingatkanku pada awal cerita kita. Terima kasih sudah menjadi bagian terindah dalam hidupku. 🤍"
},

2:{
title:"Your Smile ✨",
text:"Senyummu selalu berhasil membuat hariku terasa lebih baik, bahkan di saat semuanya terasa berat."
},

3:{
title:"Favorite Day 🌸",
text:"Setiap momen bersamamu selalu terasa spesial dan layak untuk dikenang selamanya."
},

4:{
title:"Sweet Memory 🤍",
text:"Terima kasih karena selalu menghadirkan kebahagiaan di setiap kenangan yang kita ciptakan."
},

5:{
title:"Little Happiness 🤎",
text:"Kebahagiaan kecil bersamamu selalu terasa lebih berarti daripada apa pun."
},

6:{
title:"Always Together 💕",
text:"Semoga kita bisa terus berjalan bersama dan saling menguatkan dalam setiap langkah."
},

7:{
title:"Thank You 🤍",
text:"Terima kasih karena sudah menjadi bagian terindah dalam perjalanan hidupku."
},

8:{
title:"Forever Us 🌙",
text:"Semoga semua cerita indah kita masih akan terus bertambah di masa depan."
},

9:{
title:"Best Moment 📸",
text:"Foto ini akan selalu mengingatkanku pada salah satu momen terbaik dalam hidupku."
},

10:{
title:"Special Day 🎂🤍",
text:"Foto ini selalu punya tempat yang spesial di hatiku, karena ini adalah momen ketika kamu merayakan ulang tahunku dan membuat hariku terasa begitu istimewa. Terima kasih sudah meluangkan waktu, perhatian, dan kasih sayangmu untuk membuatku merasa sangat berharga. Sekarang giliran aku yang ingin mengucapkan, Happy Birthday Sayanggg 🤍. Semoga semua doa dan harapan baik selalu menyertaimu. Thank you for being my favorite person. Happy Birthday, I Love You Forever 🤍"
},

};

function showMessage(number){

    popupTitle.innerHTML = memories[number].title;

    popupText.innerHTML = memories[number].text;

    popup.classList.add("show");

}

function closeMessage(){

    popup.classList.remove("show");

}

window.onclick = function(e){

    if(e.target == popup){

        closeMessage();

    }

}
/* ==========================================
        GIFT BOX
========================================== */

const giftBox=document.getElementById("giftBox");
const giftContent=document.getElementById("giftContent");

function openGiftBox(){

    giftBox.style.transform="scale(1.2) rotate(15deg)";
    giftBox.style.opacity="0";

    setTimeout(()=>{

        giftBox.style.display="none";

        giftContent.style.display="block";

        createConfetti();

    },800);

}

/* ==========================================
        REPLAY
========================================== */

function restartJourney(){

    currentPage=0;

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    showPage(0);

    if(music){

        music.currentTime=0;

        music.play();

    }

}

/* ==========================================
        FLOWERS
========================================== */

function createFlowers(){

setInterval(()=>{

const flower=document.createElement("div");

flower.className="flower";

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=
(5+Math.random()*5)+"s";

document.body.appendChild(flower);

setTimeout(()=>{

flower.remove();

},10000);

},500);

}

/* ==========================================
        HEARTS
========================================== */

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="🤍";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=
(5+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

},900);

}

/* ==========================================
        CONFETTI
========================================== */

function createConfetti(){

const colors=[
"#FFD89B",
"#FFF0DA",
"#C98E62",
"#FFE4C4",
"#FFFFFF"
];

for(let i=0;i<100;i++){

const confetti=document.createElement("div");

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.background=
colors[Math.floor(Math.random()*colors.length)];

confetti.style.animationDuration=
(2+Math.random()*2)+"s";

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},4000);

}

}

/* ==========================================
        SHOOTING STAR
========================================== */

function createShootingStar(){

setInterval(()=>{

const star=document.createElement("div");

star.className="shooting-star";

star.style.top=Math.random()*40+"vh";

star.style.left="-150px";

document.querySelector(".night-sky")?.appendChild(star);

setTimeout(()=>{

star.remove();

},4000);

},6000);

}

/* ==========================================
        TYPEWRITER EFFECT
========================================== */

const typingLetter=document.getElementById("typingLetter");

if(typingLetter){

const fullText=typingLetter.innerHTML;

typingLetter.innerHTML="";

let index=0;

function typeLetter(){

if(index<fullText.length){

typingLetter.innerHTML+=fullText.charAt(index);

index++;

setTimeout(typeLetter,25);

}

}

setTimeout(typeLetter,800);

}

/* ==========================================
        FINISH
========================================== */

console.log("Birthday Website V4 Loaded Successfully 🤍");