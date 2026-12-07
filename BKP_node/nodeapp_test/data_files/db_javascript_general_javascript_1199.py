==============================
 finally in ajax call  
==============================
$.ajax({         type: "GET",         dataType: dataType,         contentType: contentType,         async: TRUE,         url: $('html form:nth-child(1)').attr('action') + "?" $('html form:nth-child(1)').serialize(),         success: function(data) {             console.log("FUNFOU!");         },         error: function(data) {             console.log("N&Atilde;O FUNFOU!");         },         complete: function(data) {             console.log("SEMPRE FUNFA!");              //A function to be called when the request finishes              // (after success and error callbacks are executed).          }     });
  
==============================
1199 at  Tue Oct 12 2021 13:28:09 GMT+0100 (GMT+01:00)
==============================
