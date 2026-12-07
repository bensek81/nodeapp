309

Mon Oct 04 2021 19:24:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  chrome extension get current tab url  ?

chrome.tabs.query({
    currentWindow: true,
    active: true
}, function(tabs) {
    console.log(tabs[0].url);
});

