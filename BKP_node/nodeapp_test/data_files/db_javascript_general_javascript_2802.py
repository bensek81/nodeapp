==============================
 jquery ajax CORS  
==============================
var settings = {           'cache': false,           'dataType': "jsonp",           "async": true,           "crossDomain": true,           "url": "https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=place_id:"+me.originPlaceId+"&destinations=place_id:"+me.destinationPlaceId+"&reg;ion=ng&units=metric&key=mykey",           "method": "GET",           "headers": {               "accept": "application/json",               "Access-Control-Allow-Origin":"*"           }       }        $.ajax(settings).done(function (response) {           console.log(response);        });
__code-examples__javascript__jquery_ajax_CORS__?
var settings = {           'cache': false,           'dataType': "jsonp",           "async": true,           "crossDomain": true,           "url": "https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=place_id:"+me.originPlaceId+"&destinations=place_id:"+me.destinationPlaceId+"&reg;ion=ng&units=metric&key=mykey",           "method": "GET",           "headers": {               "accept": "application/json",               "Access-Control-Allow-Origin":"*"           }       }        $.ajax(settings).done(function (response) {           console.log(response);        });
  
==============================
2802 at  Tue Oct 12 2021 13:30:53 GMT+0100 (GMT+01:00)
==============================
