==============================
 frameworks  nodejs  how to remove only green background from video using ffmeg nodejs  
==============================
ffmpeg -i bg.jpg -i input.mp4 -filter_complex "[1:v]chromakey=0x3BBD1E:0.1:0.2[ckout];[0:v][ckout]overlay[o]" -map [o] -map 1:a output.mp4
  
==============================
300 at  Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)
==============================
