147

Mon Oct 04 2021 19:24:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  add multiple class list at once in js  ?

elem.classList.add("first");
elem.classList.add("second");
elem.classList.add("third");
is equal to: elem.classList.add("first", "second", "third");
const classArray = ["cl1", "cl2", "cl3"];
div.classList.add(...classArray);

