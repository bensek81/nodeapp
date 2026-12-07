2088

Mon Oct 04 2021 19:28:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  what is after.js  ?

After.js enables Next.js - like data fetching with any React SSR app that uses React Router.
var parent = document.createElement("div");
var child = document.createElement("p");
parent.appendChild(child);
child.after("Text");
console.log(parent.outerHTML); // "<div><p></p>Text</div>"

