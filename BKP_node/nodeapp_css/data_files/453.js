453

Mon Oct 04 2021 19:24:48 GMT+0100 (GMT+01:00)

  code-examples  javascript  display all properties of object in javascript  ?

var showKeys = function(obj) {
        var keys = [];
        for (var key in obj) {
            keys.push(key.toString() + "
                    ");    }    console.log(" {
                        " + keys + "
                    }
                    "); }

