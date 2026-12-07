1947

Mon Oct 04 2021 19:28:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  sleep in react  ?

sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds))
}
componentDidUpdate(prevProps, prevState, snapshot) {
        this.sleep(5000).then(r => { // do something       	    })     }
                    async function init() {
                        console.log(1);
                        await sleep(1000);
                        console.log(2);
                    }

                    function sleep(ms) {
                        return new Promise((resolve) => {
                            setTimeout(resolve, ms);
                        });
                    } // one liner let sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
                    setTimeout(() => {
                        console.log("World!");
                    }, 2000);

