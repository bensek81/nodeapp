512

Tue Oct 12 2021 12:26:54 GMT+0000 (temps universel coordonné)

 async axios call

async getUserAsync(name) {
    try {
        let response = await axios({
            method: 'get',
            url: `https://api.github.com/users/${name}`,
            json: true
        });
        return response;
    } catch (err) {
        console.error(err);
    }
}
/**  * Axios : Async/Await  * Put within method  */
function fetchSampleData() {
    let method = 'get' // ex. get | post | put | delete , etc     return axios[method](url,params)         .then((response) => {             // success             //-> save response to state, notification              return true // pass to finish         })         .catch((error) => {             // failed             //-> prepare, notify, handle error              return false // pass to finish         })         .then((resultBoolean) => {             // do something after success or error              return resultBoolean // for await purpose         }); }  // Implementation async function fetchResult() {     let success = await fetchSampleData()     if (success) {         // handle success          // #     } else {         // handle error         // #     } }

