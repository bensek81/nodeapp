==============================
 toggle text jquery  
==============================
$("button").click(function(){   $(this).text($(this).text() == 'Show' ? 'Close' : 'Show'); });
$(function(){    $(".pushme").click(function () {       $(this).text(function(i, text){           return text === "PUSH ME" ? "DON'T PUSH ME" : "PUSH ME";       })    }); })
    $(".email-slide").click(function(){     $("#panel").slideToggle("slow");     $(this)     .text("Close")     .toggleClass("active"); });
  
==============================
4549 at  Tue Oct 12 2021 13:33:51 GMT+0100 (GMT+01:00)
==============================
