==============================
 stop a video jquery  
==============================
$('#playButton').click(function(event){   $('#theVideo').get(0).play();    setTimeout(function(){     $('#theVideo').get(0).pause();     $('#theVideo').get(0).currentTime = 0;   }, 7000); });
var media = $("#video-id").get(0); media.pause(); media.currentTime = 0;
  
==============================
4467 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
