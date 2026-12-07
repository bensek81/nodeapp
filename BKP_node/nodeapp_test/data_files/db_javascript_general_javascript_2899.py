==============================
 jquery extract number from string  
==============================
var id_of_div = "div_id_12"; var id_number = parseInt(id_of_div.replace(/[^0-9.]/g, "")); console.log(id_number);//12
 // Html: <span id="foo">280ms</span>  var text = $('#foo').text(); var number = parseInt(text, 10); alert(number);  // parseInt('ms120'.replace(/[^0-9\.]/g, ''), 10);
You can get it like this:  var suffix = 'comment_like_123456'.match(/\d+/); // 123456  With respect to button:  $('.comment_like').click(function(){   var suffix = this.id.match(/\d+/); // 123456 });  It works for me.
  
==============================
2899 at  Tue Oct 12 2021 13:31:03 GMT+0100 (GMT+01:00)
==============================
