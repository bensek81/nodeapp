307

Mon Oct 04 2021 19:24:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  chrome.extension.getBackgroundPage()  ?

(function() {
    var otherWindows = chrome.extension.getBackgroundPage();
    console.log(otherWindows.backgroundFunction());
})();
var page = browser.extension.getBackgroundPage()

