const container =
document.getElementById("player-container");


if(container){


fetch("/player.html")


.then(response=>response.text())


.then(html=>{


container.innerHTML=html;



const script=document.createElement("script");


script.src="/player.js";


document.body.appendChild(script);


});


}