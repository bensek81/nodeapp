==============================
 frameworks  nodejs  nodejs promise async  
==============================
// server.js
 
function square(x) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(Math.pow(x, 2));
    }, 2000);
  });
}
 
async function layer(x)
{
  const value = await square(x);
  console.log(value);
}
 
layer(10);
// Normal Function
function add(a,b){
  return a + b;
}
// Async Function
async function add(a,b){
  return a + b;
}
  
==============================
792 at  Thu Oct 14 2021 20:41:52 GMT+0100 (GMT+01:00)
==============================
