==============================
 how to loop audio in js  
==============================
myAudio = new Audio('someSound.ogg');  if (typeof myAudio.loop == 'boolean') {     myAudio.loop = true; } else {     myAudio.addEventListener('ended', function() {         this.currentTime = 0;         this.play();     }, false); } myAudio.play();
  
==============================
1742 at  Tue Oct 12 2021 13:29:04 GMT+0100 (GMT+01:00)
==============================
