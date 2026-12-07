614

Mon Oct 04 2021 19:25:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  get full page height javascript  ?

var body = document.body,
    html = document.documentElement;
var height = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);

