==============================
 javascript knowing when space is pressed  
==============================
// event = keyup or keydown document.addEventListener('keyup', event => {   if (event.code === 'Space') {     console.log('Space pressed'); //whatever you want to do when space is pressed   } }) //don't forget to upvote answers that help you !
document.body.onkeyup = function(e){     if(e.keyCode == 32){         //your code     } }
  
==============================
2420 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
