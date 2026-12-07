==============================
 get radio button value javascript  
==============================
document.querySelector('input[name="rate"]:checked').value;
document.getElementById('submit').onclick = function() {     var radios = document.getElementsByName('contact');     for (var radio of radios)     {         if (radio.checked) {             alert(radio.value);         }     } }
    var elements = document.getElementsByName('radioButton');     var checkedButton;     console.log(elements);     elements.forEach(e => {         if (e.checked) {             //if radio button is checked, set sort style             checkedButton = e.value;         }     });
if (document.getElementById('r1').checked) {   rate_value = document.getElementById('r1').value; } 
  
==============================
1404 at  Tue Oct 12 2021 13:28:31 GMT+0100 (GMT+01:00)
==============================
