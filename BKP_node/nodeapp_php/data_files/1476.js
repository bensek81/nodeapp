1476

Mon Oct 04 2021 19:27:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  js stop form submit  ?

< button type = "submit"
onclick = "submitButtonClick(event)" > Submit < /button> <script> function submitButtonClick(event) { 		event.preventDefault(); 		/ / other stuff you want to do instead...
} < /script> <
form name = "foo"
onsubmit = "return false" >

