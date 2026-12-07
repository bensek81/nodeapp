==============================
 when classes change event listener js  
==============================
//jQuery listen for checkbox change  $("#myCheckBoxID").change(function() {      if(this.checked) {          //I am checked      }else{          //I'm not checked      }  });
const mutationObserver = new MutationObserver(mutationsList => {       mutationsList.forEach(mutation => { 		if (mutation.attributeName === 'class') { 			// classes have changed 		} 	}); });  mutationObserver.observe( 	// a document object you want to watch. some examples of document objects: 	// document.getElementById('id') 	// document.getElementsByClassName('class')[5] 	// document.querySelector('[query=selector]') 	// etc 	,{ attributes: true } )  // when you wanr to remove the listener mutationObserver.disconnect();
document.getElementById('my-select').addEventListener('change', function() {   console.log('You selected: ', this.value); });
<!--  	You can use any of the following: 	onkeydown, onkeyup or onchange  -->  <input type="text" onkeydown="keydownFunction()"  onkeyup="keyupFunction()" onchange="changeFunction()">
selectId.addEventListener("change", function() {  });
$('#myTextAreaID').on('input propertychange paste', function() {      //my Textarea content has changed  });
  
==============================
4724 at  Tue Oct 12 2021 13:34:11 GMT+0100 (GMT+01:00)
==============================
