1123

Mon Oct 04 2021 19:26:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript onclick event listener  ?

document.getElementById("myBtn").addEventListener("click", function() {
    alert("Hello World!");
});
const element = document.querySelector(".class__name");
element.addEventListener("click", () => {
    console.log("clicked element");
});
element.addEventListener("click", function() {
    element.innerText = "something";
});

