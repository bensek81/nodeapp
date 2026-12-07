==============================
 how to set json type jquery ajax  
==============================
$.ajax({     type: "POST",     contentType: "application/json",     url: 'http://localhost:16329/Hello',     data: { name: 'norm' },     dataType: "json" });
        $.ajax({             type: "POST",             url: siteRoot + "api/SpaceGame/AddPlayer",             async: false,             data: JSON.stringify({ Name: playersShip.name, Credits: playersShip.credits }),             contentType: "application/json",             complete: function (data) {             console.log(data);             wait = false;         }     });
  
==============================
1836 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
