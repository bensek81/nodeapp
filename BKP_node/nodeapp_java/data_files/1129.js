1129

Mon Oct 04 2021 19:26:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript play pause button  ?

var button = document.getElementById("button");
var audio = document.getElementById("player");
button.addEventListener("click", function() {
    if (audio.paused) {
        audio.play();
        button.innerHTML = "Pause";
    } else {
        audio.pause();
        button.innerHTML = "Play";
    }
});

