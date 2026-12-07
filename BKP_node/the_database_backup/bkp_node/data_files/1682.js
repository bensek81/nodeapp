1682

Mon Oct 04 2021 19:27:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  onclick focus out jquery  ?

var focus = 0,
    blur = 0;
$("p").focusout(function() {
    focus++;
    $("#focus-count").text("focusout fired: " + focus + "x");
}).blur(function() {
    blur++;
    $("#blur-count").text("blur fired: " + blur + "x");
});

