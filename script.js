window.addEventListener("scroll", function(){

    const logo = document.getElementById("songLogo");


    if(window.scrollY > 70){

        logo.classList.add("hidden");

    } else {

        logo.classList.remove("hidden");

    }

});

// =======================
// SCROLL TESTO
// =======================


const lyricsButton = document.getElementById("lyrics-button");


if(lyricsButton){


lyricsButton.addEventListener("click", ()=>{


document
.getElementById("lyrics")
.scrollIntoView({

behavior:"smooth"

});


});


}


// =======================
// PLAYER AUDIO
// =======================


const audio = document.getElementById("audio");



if(audio){

// =======================
// CLICK BARRA TEMPO
// =======================


const progress = document.querySelector(".progress");


progress.addEventListener("click", (event)=>{


const width = progress.clientWidth;


const clickX = event.offsetX;



const duration = audio.duration;



audio.currentTime =
(clickX / width) * duration;

// =======================
// SKIP
// =======================


const previousButton =
document.getElementById("previous-button");


const nextButton =
document.getElementById("next-button");





if(previousButton){


previousButton.addEventListener("click", ()=>{


if(audio.currentTime > 5){


audio.currentTime = 0;


}

else{


audio.currentTime =
Math.max(0, audio.currentTime - 10);


}


});


}







if(nextButton){


nextButton.addEventListener("click", ()=>{


audio.currentTime =
Math.min(
audio.duration,
audio.currentTime + 10
);


});


}

});

const playButton =
document.getElementById("play-button");


const currentTime =
document.getElementById("current-time");


const duration =
document.getElementById("duration");


const progressFill =
document.getElementById("progress-fill");






const playIcon = `

<svg viewBox="0 0 24 24">

<path d="M9 6v12l9-6z"/>

</svg>

`;





const pauseIcon = `

<svg viewBox="0 0 24 24">

<path d="M7 6h4v12H7z"/>

<path d="M13 6h4v12h-4z"/>

</svg>

`;









playButton.addEventListener("click", ()=>{


if(audio.paused){


audio.play();


playButton.innerHTML = pauseIcon;


}

else{


audio.pause();


playButton.innerHTML = playIcon;


}


});









audio.addEventListener(
"loadedmetadata",
()=>{


duration.textContent =
formatTime(audio.duration);


});








audio.addEventListener(
"timeupdate",
()=>{


currentTime.textContent =
formatTime(audio.currentTime);



const percent =
(audio.currentTime / audio.duration) * 100;



progressFill.style.width =
percent + "%";



});









audio.addEventListener(
"ended",
()=>{


playButton.innerHTML =
playIcon;


});








function formatTime(seconds){


let minutes =
Math.floor(seconds / 60);


let secs =
Math.floor(seconds % 60);



if(secs < 10){

secs = "0" + secs;

}



return minutes + ":" + secs;


}



}