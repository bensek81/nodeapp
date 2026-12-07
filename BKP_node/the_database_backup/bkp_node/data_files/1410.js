1410

Mon Oct 04 2021 19:26:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  js get mouseclick  ?

function printMousePos(event) {
    document.body.textContent = "clientX: " + event.clientX + " - clientY: " + event.clientY;
}
document.addEventListener("click", printMousePos);

