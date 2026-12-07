==============================
 javascript play pause button  
==============================
var button = document.getElementById("button"); var audio = document.getElementById("player");  button.addEventListener("click", function(){   if(audio.paused){     audio.play();     button.innerHTML = "Pause";   } else {     audio.pause();     button.innerHTML = "Play";   } });
  
==============================
2497 at  Tue Oct 12 2021 13:30:23 GMT+0100 (GMT+01:00)
==============================
