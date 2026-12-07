==============================
 ajax add header  
==============================
$.ajax({     url: "/test",     headers: {"X-Test-Header": "test-value"} });
$.ajax({   type: "POST",   beforeSend: function(request) {     request.setRequestHeader("Authority", authorizationToken);   },   url: "entities",   data: "json=" + escape(JSON.stringify(createRequestObject)),   processData: false,   success: function(msg) {     $("#results").append("The result =" + StringifyPretty(msg));   } });
  
==============================
387 at  Tue Oct 12 2021 13:26:41 GMT+0100 (GMT+01:00)
==============================
