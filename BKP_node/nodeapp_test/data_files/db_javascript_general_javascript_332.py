==============================
 add class to body javascript  
==============================
openModal = (event) => {   document.body.classList.add('modal-open');   this.setState({ showModal: true }); } hideModal = (event) => {   document.body.classList.remove('modal-open');   this.setState({ showModal: false }); }
var body = document.body;  body.classList.add("body_class");
element.classList.add('class'); element.classList.remove('class');
var someElement= document.getElementById("myElement");      someElement.className += " newclass";//add "newclass" to element (space in front is important)
// correct me if im wrong var MainDiv = document.createElement('div'); var ChildDiv1 = MainDiv.createElement('div'); ChildDiv1.className = 'contextmenu_contextMenu_3_a2Z contextmenu_ContextMenuFocusContainer_2thYU'; ChildDiv1.tabIndex = "0"; ChildDiv1.style = "visibility: visible; bottom: 56px; right: 68px;" var ChildDiv2 = ChildDiv1.createElement('div'); ChildDiv1.className = 'contextmenu_contextMenuContents_1yyTu'; var DivButton1 = ChildDiv2.createElement('div'); DivButton1.className = 'contextmenu_contextMenuItem_CBC-y contextMenuItem'; DivButton1.value = "Upload an Image"; var DivButton2 = ChildDiv2.createElement('div'); DivButton2.className = 'contextmenu_contextMenuItem_CBC-y contextMenuItem'; DivButton2.value = "Share Your Trade Offer URL"; document.body.appendChild(MainDiv);
  
==============================
332 at  Tue Oct 12 2021 13:26:36 GMT+0100 (GMT+01:00)
==============================
