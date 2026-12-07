==============================
 how to select data attribute in javascript  
==============================
const link = document.querySelector('[data-link="1"]');
//javascript get html data attribute <button data-id="1" >Click</button> <button data-id="2" >Click</button> <button data-id="3" >Click</button> const btns=document.querySelectorAll('button[data-id]'); [...btns].forEach(btn => console.log(btn.getAttribute('data-id')))
const article = document.querySelector('#electric-cars');   article.dataset.columns // "3" article.dataset.indexNumber // "12314" article.dataset.parent // "cars"
$("[attribute=value]")
  
==============================
1827 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
