==============================
 stop propagation event  
==============================
$("span").click(function(event){   event.stopPropagation();   alert("The span element was clicked."); }); $("p").click(function(event){   alert("The p element was clicked."); }); $("div").click(function(){   alert("The div element was clicked."); });
event.stopPropagation();
  
==============================
4469 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
