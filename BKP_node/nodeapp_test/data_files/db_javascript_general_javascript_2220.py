==============================
 javascript detect dark mode  
==============================
const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {     // dark mode } 
const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches  console.log(isDarkMode) // Result: True or False 
  
==============================
2220 at  Tue Oct 12 2021 13:29:53 GMT+0100 (GMT+01:00)
==============================
