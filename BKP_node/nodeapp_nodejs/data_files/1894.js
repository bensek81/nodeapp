1894

Mon Oct 04 2021 19:28:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  run function every second javascript  ?

setInterval(function() { //this code runs every second   }, 1000);  
            setInterval(function() { //this code runs every second  }, 1000);
                        var time = 1;
                        var interval = setInterval(function() {
                            if (time <= 3) {
                                alert(time);
                                time++;
                            } else {
                                clearInterval(interval);
                            }
                        }, 5000);

