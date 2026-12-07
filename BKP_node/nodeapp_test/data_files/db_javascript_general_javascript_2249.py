==============================
 javascript draw circle on canvas  
==============================
var canvas = document.getElementById("canvas"); var ctx = canvas.getContext("2d"); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fillStyle = "red"; ctx.fill();
function draw()   { var canvas = document.getElementById('circle'); if (canvas.getContext) { var ctx = canvas.getContext('2d');  var X = canvas.width / 2; var Y = canvas.height / 2; var R = 45; ctx.beginPath(); ctx.arc(X, Y, R, 0, 2 * Math.PI, false); ctx.lineWidth = 3; ctx.strokeStyle = '#FF0000'; ctx.stroke(); } }
<!DOCTYPE html>   <html>   <head>   <meta charset=utf-8 />   <title>Draw a circle</title>   </head>   <body onload="draw();">   <canvas id="circle" width="150" height="150"></canvas>   </body>   </html>
  
==============================
2249 at  Tue Oct 12 2021 13:29:55 GMT+0100 (GMT+01:00)
==============================
