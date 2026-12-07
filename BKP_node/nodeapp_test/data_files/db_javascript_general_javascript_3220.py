==============================
 js get data attribute  
==============================
var element = document.querySelector('.element'); var dataAttribute = element.getAttribute('data-name'); // replace "data-name" with your data attribute name  console.log(dataAttribute);
//get data-id attribute in plain Javascript  var element = document.getElementById('myDivID');  var dataID = element.getAttribute('data-id');    //get data-id using jQuery  var dataID = $('myDivID').data('data-id');  
//javascript get html data attribute <button data-id="1" >Click</button> <button data-id="2" >Click</button> <button data-id="3" >Click</button> const btns=document.querySelectorAll('button[data-id]'); [...btns].forEach(btn => console.log(btn.getAttribute('data-id')))
// <div id="element" data-name="john"></div>  const el = document.querySelector('#element') el.dataset.name // 'john'
/* index.html <div   id="test-div"   data-first-name="Tom"   data-last-name="Mot"   data-active ></div> */  // Reading const div = document.getElementById("test-div"); console.log(div.dataset); /* {   active: ""   firstName: "Tom"   lastName: "Mot" } */  // Writing const div = document.getElementById("test-div"); div.dataset.test = "Hello World!"; console.log(div.dataset.test); // Hello World
const article = document.querySelector('#electric-cars');   article.dataset.columns // "3" article.dataset.indexNumber // "12314" article.dataset.parent // "cars"
  
==============================
3220 at  Tue Oct 12 2021 13:31:35 GMT+0100 (GMT+01:00)
==============================
