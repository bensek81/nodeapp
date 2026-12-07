2095

Mon Oct 04 2021 19:28:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  window.history.pushstate typescript  ?

const url = new URL(window.location.href);
url.searchParams.set("key", "value");
const href = url.toString();
window.history.pushState({}, ', href);

