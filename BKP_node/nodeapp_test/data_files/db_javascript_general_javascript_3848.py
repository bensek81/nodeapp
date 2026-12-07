==============================
 permission api query js  
==============================
navigator.permissions.query({name:'geolocation'}).then(function(result) {  if (result.state == 'granted') {    showLocalNewsWithGeolocation();  } else if (result.state == 'prompt') {    showButtonToEnableLocalNews();  }  // Don't do anything if the permission was denied. }); //name: camera //name: microphone
  
==============================
3848 at  Tue Oct 12 2021 13:32:41 GMT+0100 (GMT+01:00)
==============================
