732

Mon Oct 04 2021 19:25:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to do text to speech in javascript  ?

var msg = new SpeechSynthesisUtterance();
msg.text = "Hello World";
window.speechSynthesis.speak(msg);

