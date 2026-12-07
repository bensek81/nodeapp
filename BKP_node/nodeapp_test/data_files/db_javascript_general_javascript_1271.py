==============================
 forward and reverse loop one by one js  
==============================
var arr = ['red', 'blue', 'black', 'green']; var currentIndex = 0;  var nextBtn = document.getElementById('nextBtn'); var prevBtn = document.getElementById('prevBtn');  nextBtn.addEventListener('click', nextItem);  prevBtn.addEventListener('click', prevItem);  function nextItem() {   if (currentIndex === (arr.length - 1)) {     return;   }      console.log(     arr[++currentIndex]   ); }  function prevItem() {   if (currentIndex === 0) {     return;   }      console.log(     arr[--currentIndex]   ); }
  
==============================
1271 at  Tue Oct 12 2021 13:28:17 GMT+0100 (GMT+01:00)
==============================
