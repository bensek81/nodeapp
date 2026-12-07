==============================
 javascript canvas touchmove  
==============================
// on brouser var canv = document.getElementById('my_canvas'); canv.addEventListener('mousemove', e => {     console.log({x:e.offsetX, y:e.offsetY, z:e}) });  // for mobile on touch var canv = document.getElementById('my_canvas'); canv.addEventListener('touchmove', e => {     ee = e.touches[0];     console.log({x:ee.clientX, y:ee.clientY, z:e}) });
  
==============================
2104 at  Tue Oct 12 2021 13:29:41 GMT+0100 (GMT+01:00)
==============================
