==============================
 how to make a screen recording software with js  
==============================
const stream = await navigator. mediaDevices. getDisplayMedia({ video: { mediaSource: "screen" } }); const recorder = new MediaRecorder(stream); const chunks = []; recorder. ondataavailable = e => chunks. push(e. ... recorder. onstop = e => { const completeBlob = new Blob(chunks, { type: chunks[0]. type }); video.
  
==============================
1752 at  Tue Oct 12 2021 13:29:05 GMT+0100 (GMT+01:00)
==============================
