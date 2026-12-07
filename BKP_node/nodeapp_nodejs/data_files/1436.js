1436

Mon Oct 04 2021 19:27:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  js mouse position relative to element  ?

// e = Mouse click event. let rect = e.target.getBoundingClientRect(); let x = e.clientX - rect.left; //x position within the element. let y = e.clientY - rect.top;  //y position within the element.

