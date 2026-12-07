1174

Mon Oct 04 2021 19:26:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript replace <br> with n  ?

var str = $("#mydiv").html();
var regex = /<brs*[/]?>/gi;
$("#mydiv").html(str.replace(regex, "
            "));

