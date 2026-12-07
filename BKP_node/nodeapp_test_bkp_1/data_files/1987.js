1987

Mon Oct 04 2021 19:28:16 GMT+0100 (GMT+01:00)

  code-examples  javascript  sweet alert after click ok redirect  ?

swal({
    title: "Wow!",
    text: "Message!",
    type: "success"
}).then(function() {
    window.location = "redirectURL";
});

