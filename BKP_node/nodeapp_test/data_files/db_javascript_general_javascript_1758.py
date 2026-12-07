==============================
 how to make background image move mmousemove jquery  
==============================
how to make background image move mmousemove with jquery: $('background-section').mousemove(function (e) {   // values: e.clientX, e.clientY, e.pageX, e.pageY   // console.log(moveX = (e.pageX));   let moveX = (e.pageX * -1 / 20);   let moveY = (e.pageY * -1 / 15);   $(this).css('background-position', moveX + 'px ' + moveY + 'px'); });
  
==============================
1758 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
