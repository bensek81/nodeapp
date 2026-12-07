1695

Mon Oct 04 2021 19:27:38 GMT+0100 (GMT+01:00)

  code-examples  javascript  pass header in ajax  ?

$.ajax({
    url: "/test",
    headers: {
        "X-Test-Header": "test-value"
    }
});
$.ajax({
    type: "POST",
    beforeSend: function(request) {
        request.setRequestHeader("Authority", authorizationToken);
    },
    url: "entities",
    data: "json=" + escape(JSON.stringify(createRequestObject)),
    processData: false,
    success: function(msg) {
        $("#results").append("The result =" + StringifyPretty(msg));
    }
});

