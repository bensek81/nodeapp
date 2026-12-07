367

Mon Oct 04 2021 19:24:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  copy text to clipboard jquery  ?

function copyToClipboard(element) {
    var $temp = $("<input>");
    $("body").append($temp);
    $temp.val($(element).html()).select();
    document.execCommand("copy");
    $temp.remove();
}
document.execCommand("copy");

