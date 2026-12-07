1715

Mon Oct 04 2021 19:27:40 GMT+0100 (GMT+01:00)

  code-examples  javascript  print mouse click x and y  ?

function printMousePos(event) {
    document.body.textContent = "clientX: " + event.clientX + " - clientY: " + event.clientY;
}
document.addEventListener("click", printMousePos);

