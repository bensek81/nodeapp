2100

Mon Oct 04 2021 19:28:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  window location redirect javascript  ?

// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
window.location.href = "http://mywebsite.com/home.html";
// similar as an HTTP redirect, page will be not in browser history window.location.replace("/replaced.html");  // similar as clicking on a link, page will be on history :-) window.location.href = "/replaced.html";

