164

Mon Oct 04 2021 19:24:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  ajax post cancel request  ?

var xhr = $.ajax({
    type: "POST",
    url: "some.php",
    data: "name=John&location=Boston",
    success: function(msg) {
        alert("Data Saved: " + msg);
    }
}); //kill the request xhr.abort()

