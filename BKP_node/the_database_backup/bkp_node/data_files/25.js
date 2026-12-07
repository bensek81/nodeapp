25

Mon Oct 04 2021 19:23:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  Delay js function  ?

var delayInMilliseconds = 1000; //1 second  setTimeout(function() {   //your code to be executed after 1 second }, delayInMilliseconds); 
setTimeout(function() { //your code here }, 1000);
            console.log("Hello");
            setTimeout(() => {
                console.log("World!");
            }, 2000);
            $(this).delay(1000).queue(function() { // your Code | Function here            $(this).dequeue();      });
                        setTimeout( /*how many milaseconds you want to delay */ )

                        function sleep(ms) {
                            return new Promise(resolve => setTimeout(resolve, ms));
                        }
                        console.log("Hello");
                        sleep(2000).then(() => {
                            console.log("World!");
                        });

