825

Mon Oct 04 2021 19:25:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to serialize form data in jquery  ?

$("button").click(function() {
    $("div").text($("form").serialize());
});
var data = {};
$(".form-selector").serializeArray().map(function(x) {
    data[x.name] = x.value;
});

