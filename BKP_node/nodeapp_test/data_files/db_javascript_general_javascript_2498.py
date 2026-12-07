==============================
 javascript play sound onclick  
==============================
var audio = new Audio("folder_name/audio_file.mp3"); audio.play();
var audio = new Audio("soundfile.wav");  document.onclick = function() {   audio.play(); }
<script> function play() {   var audio = new Audio('https://interactive-examples.mdn.mozilla.net/media/examples/t-rex-roar.mp3');   audio.play(); } </script> <button onclick-"play();">PLAY MY AUDIO</button>
<audio id="audio" src="http://www.soundjay.com/button/beep-07.wav" autoplay="false" ></audio> <a onclick="playSound();"> Play</a> <script>   function playSound() {   var sound = document.getElementById("audio");   sound.play(); } </script>
  
==============================
2498 at  Tue Oct 12 2021 13:30:23 GMT+0100 (GMT+01:00)
==============================
