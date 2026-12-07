1005

Mon Oct 04 2021 19:25:52 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript detect ios device  ?

function isIOSDevice() {
    return !!navigator.platform && /iPad|iPhone|iPod/.test(navigator.platform);
}
if (isIOSDevice()) {
    console.log("I am an IOS device!");
}

