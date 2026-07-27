// ===============================
// PLAYLIST
// ===============================

const playlist = [

{
title:"88 BARRE DI VALLE D'INTELVI",
artist:"NIQ33 CRI17",
cover:"/covers/88 BARRE DI VALLE D'INTELVI.jpeg",
audio:"/music/88 BARRE DI VALLE D'INTELVI.wav",
duration:"2:52"
},

{
title:"PHONK BILINGUE (SCAMBIO CULTURALE)",
artist:"NIQ33 CRI17",
cover:"/covers/PHONK BILINGUE (SCAMBIO CULTURALE) PROD. BLACK LION BEATS .jpeg",
audio:"/music/PHONK BILINGUE.wav",
duration:"2:48"
},

{
title:"2026y (88BVI 2)",
artist:"NIQ33 CRI17",
cover:"/covers/2026y.jpeg",
audio:"/music/2026y.wav",
duration:"1:46"
},

{
title:"08m",
artist:"NIQ33 CRI17",
cover:"/covers/08m.jpeg",
audio:"/music/08m.wav",
duration:"3:43"
},

{
title:"08d",
artist:"NIQ33 CRI17",
cover:"/covers/08d.jpeg",
audio:"/music/08d.wav",
duration:"3:31"
}

];




// ===============================
// ELEMENTI
// ===============================


const audio = document.getElementById("global-audio");

if(!audio) {
    console.log("player non trovato");
    throw new Error("audio mancante");
}


const cover = document.getElementById("player-cover");
const title = document.getElementById("player-title");
const artist = document.getElementById("player-artist");

const playBtn = document.getElementById("play-global");
const nextBtn = document.getElementById("next-global");
const prevBtn = document.getElementById("previous-global");

const fill = document.getElementById("global-fill");

const currentTime = document.getElementById("global-current");
const duration = document.getElementById("global-duration");





// ===============================
// STATO SALVATO
// ===============================


let currentTrack =
Number(localStorage.getItem("track")) || 0;


let savedTime =
Number(localStorage.getItem("time")) || 0;





// ===============================
// CARICA BRANO
// ===============================


function loadTrack(index, autoplay=false){


currentTrack=index;


localStorage.setItem(
"track",
index
);



let song = playlist[index];


audio.src=song.audio;


cover.src=song.cover;

title.textContent=song.title;

artist.textContent=song.artist;

duration.textContent=song.duration;



audio.currentTime =
Number(localStorage.getItem("time")) || 0;



if(autoplay){

audio.play();

playBtn.textContent="❚❚";

}else{

playBtn.textContent="▶";

}


}







// ===============================
// PLAY PAUSA
// ===============================


playBtn.onclick=()=>{


if(audio.paused){

audio.play();

playBtn.textContent="❚❚";


}else{

audio.pause();

playBtn.textContent="▶";

}


};







// ===============================
// NEXT
// ===============================


nextBtn.onclick=()=>{


let next=currentTrack+1;


if(next>=playlist.length)
next=0;



localStorage.setItem(
"time",
0
);



loadTrack(next,true);


};








// ===============================
// PREVIOUS
// ===============================


prevBtn.onclick=()=>{


let previous=currentTrack-1;


if(previous<0)
previous=playlist.length-1;



localStorage.setItem(
"time",
0
);



loadTrack(previous,true);


};









// ===============================
// TEMPO
// ===============================


audio.addEventListener(
"timeupdate",
()=>{


if(!audio.duration)
return;



let percent =
(audio.currentTime/audio.duration)*100;


fill.style.width =
percent+"%";



currentTime.textContent =
formatTime(audio.currentTime);



localStorage.setItem(
"time",
audio.currentTime
);


});








// ===============================
// FINE BRANO
// ===============================


audio.addEventListener(
"ended",
()=>{

nextBtn.click();

});








function formatTime(sec){

let min=Math.floor(sec/60);

let s=Math.floor(sec%60);


if(s<10)
s="0"+s;


return min+":"+s;

}







// ===============================
// AVVIO
// ===============================


loadTrack(
currentTrack,
false
);