540

Mon Oct 04 2021 19:24:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  first child element javascript  ?

Both these will give you the first child node: console.log(parentElement.firstChild); // or console.log(parentElement.childNodes[0]);  If you need the first child that is an element node then use:  console.log(parentElement.children[0]);

