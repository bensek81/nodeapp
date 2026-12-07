==============================
 cut text if too long javascript  
==============================
if(snippet.length > 1024) { text = snippet.substring(0, 1024)//cuts to 1024 last = text.lastIndexOf(" ")//gets last space (to avoid cutting the middle of a word) text = text.substring(0, last)//cuts from last space (to avoid cutting the middle of a word) text = text + ` (...)`//adds (...) at the end to show that it's cut }
  
==============================
898 at  Tue Oct 12 2021 13:27:35 GMT+0100 (GMT+01:00)
==============================
