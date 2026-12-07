875

Mon Oct 04 2021 19:25:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  include multiple js files using jQuery $.getScript()  ?

$.when($.getScript("/mypath/myscript1.js"), $.getScript("/mypath/myscript2.js"), $.getScript("/mypath/myscript3.js"), $.Deferred(function(deferred) {
        $(deferred.resolve);
    })).done(function() { //place your code here, the scripts are all loaded      });

