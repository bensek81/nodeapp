1968

Mon Oct 04 2021 19:28:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  stop propagation event  ?

$("span").click(function(event) {
    event.stopPropagation();
    alert("The span element was clicked.");
});
$("p").click(function(event) {
    alert("The p element was clicked.");
});
$("div").click(function() {
    alert("The div element was clicked.");
});
event.stopPropagation();

