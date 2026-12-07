113

Tue Oct 12 2021 10:39:03 GMT+0000 (temps universel coordonné)

 Html tab

& nbsp; < !--1 space-- > & ensp; < !--tab;
2 space-- > & emsp; < !--tab;
4 space-- >
&
emsp; &
#9; or &tab;
<p style= "text-indent :5em;" > < /p> <
    d style = "padding-left:1em;" > < /d>
const showHideAll = (list) => {
        for (var i = 0; i < list.length; i++) {
            list[i].classList.remove('show');
            list[i].classList.add('hide'); // depending on what you're doing   } }  window.onload = function() {   let innerDiv = document.getElementsByClassName("inner-description");   let clicked = document.querySelectorAll('.show-hide-description');   clicked.forEach((item, i) => {     let clickedId = item.id;     document.querySelector(`#${clickedId}`).addEventListener('click',()=>{       let clickedIdDescription = document.getElementById(`${clickedId}-description`);       if(clickedIdDescription.classList.contains('show')){         showHideAll(innerDiv)       } else {         showHideAll(innerDiv)         clickedIdDescription.classList.remove('hide');         clickedIdDescription.classList.add('show');       }     })   }); }

