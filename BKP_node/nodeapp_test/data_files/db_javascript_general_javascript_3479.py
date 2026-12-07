==============================
 local storage  
==============================
localStorage.setItem('myCat', 'Tom');  var cat = localStorage.getItem('myCat');  localStorage.removeItem('myCat');  // Clear all items localStorage.clear(); 
function createItem() { 	localStorage.setItem('nameOfItem', 'value');  }  createItem() // Creates a item named 'nameOfItem' and stores a value of 'value'  function getValue() { 	return localStorage.getItem('nameOfItem');   } // Gets the value of 'nameOfItem' and returns it console.log(getValue()); //'value';
function setItem(name, value) {   localStorage.setItem(name, value); } function getItem(name) {   localStorage.getItem(name); } function deletItem(name) {   localStorage.removeItem(name); } function clearStorage() {   localStorage.clear(); }
As the answers here already talk about the coding aspect. I will talk about the concept. Local storage is basically an object stored in the specific browser you are  using in that moment. And thus it is tied to that browser in that device. It's  duration is infinite so it never expires  If you only want to store data that only lasts for that browser session( starts when you open a window and ends when you close it) then the best choice is sessionStorage
localStorage.setItem('localStorage', 1);
<form action="2.html" onsubmit="callme()">     <p>Enter your name</p>     <input id="tbName" type="text">     <button type="submit" value="submit">Submit</button> </form> <script>     function callme(){         var name = document.getElementById('tbName').value;         sessionStorage.setItem('userName', name);     } </script> 
  
==============================
3479 at  Tue Oct 12 2021 13:32:03 GMT+0100 (GMT+01:00)
==============================
