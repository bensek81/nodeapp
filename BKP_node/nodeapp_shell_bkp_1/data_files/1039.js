1039

Mon Oct 04 2021 19:25:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get body height  ?

var body = document.body,
    html = document.documentElement;
var height = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);

