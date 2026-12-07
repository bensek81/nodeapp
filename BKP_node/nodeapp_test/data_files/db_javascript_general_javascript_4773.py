==============================
 youtube skip  
==============================
const clear = (() => { const defined = v => v !== null && v !== undefined; const timeout = setInterval(() => { const ad = [...document.querySelectorAll('.ad-showing')][0]; if (defined(ad)) { const video = document.querySelector('video'); if (defined(video)) { video.currentTime = video.duration; } } }, 500); return function() { clearTimeout(timeout); } })();
  
==============================
4773 at  Tue Oct 12 2021 13:34:16 GMT+0100 (GMT+01:00)
==============================
