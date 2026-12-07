1697

Mon Oct 04 2021 19:27:38 GMT+0100 (GMT+01:00)

  code-examples  javascript  pass variable via javascript.  ?

$.post("test.php", {
    name: "John",
    time: "2pm"
}).done(function(data) {
    alert("Data Loaded: " + data);
});

