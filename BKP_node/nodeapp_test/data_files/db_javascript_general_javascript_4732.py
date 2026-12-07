==============================
 window.history.pushstate typescript  
==============================
const url = new URL(window.location.href); url.searchParams.set("key", "value"); const href = url.toString(); window.history.pushState({}, '', href);
  
==============================
4732 at  Tue Oct 12 2021 13:34:12 GMT+0100 (GMT+01:00)
==============================
