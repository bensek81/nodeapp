630

Mon Oct 04 2021 19:25:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  get selected text js  ?

// Get highlighted text this way:  window.getSelection().toString()
function disp() {
    var text = document.getElementById("text");
    var t = text.value.substr(text.selectionStart, text.selectionEnd - text.selectionStart);
    alert(t);
}

