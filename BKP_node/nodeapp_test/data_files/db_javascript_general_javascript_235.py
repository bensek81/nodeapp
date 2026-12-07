==============================
 REPLACE BROKEN IMAGES WITH A DEFAULT IMAGE  
==============================
$('img').on('error', function (){ 	$(this).attr('src', '/path/to/image/default.png'); });  /*// OR hide ---------------------------*/ $('img').on('error', function(){ 	$(this).hide(); });
  
==============================
235 at  Tue Oct 12 2021 13:26:24 GMT+0100 (GMT+01:00)
==============================
