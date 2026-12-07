1900

Mon Oct 04 2021 19:28:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  save image jpg javascript  ?

< a download = "example.jpg"
href = ""
onclick = "downloadCanvas(this);" > Download example.jpg < /a> async function downloadCanvas(el) {   const imageURI = canvas.toDataURL("image/jpg
");   el.href = imageURI; };

