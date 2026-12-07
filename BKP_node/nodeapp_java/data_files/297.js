297

Mon Oct 04 2021 19:24:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  check if an id exists javascript  ?

var myEle = document.getElementById("myElement");
if (myEle) {
    var myEleValue = myEle.value;
} //the return of getElementById is null if an element is not actually  //present inside the dom, so your if statement will fail, because null  //is considered a false value

