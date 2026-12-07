==============================
 frameworks  nodejs  node js request async await  
==============================
function doRequest(url) {
  return new Promise(function (resolve, reject) {
    request(url, function (error, res, body) {
      if (!error && res.statusCode == 200) {
        resolve(body);
      } else {
        reject(error);
      }
    });
  });
}

// Usage:

async function main() {
  let res = await doRequest(url);
  console.log(res);
}

main();  
==============================
565 at  Thu Oct 14 2021 20:41:23 GMT+0100 (GMT+01:00)
==============================
