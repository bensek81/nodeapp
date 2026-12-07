==============================
 promise.allsetteled  
==============================
/*/The Promise.allSettled() method returns a promise that resolves after all of the given promises have either fulfilled or rejected, with an array of objects that each describes the outcome of each promise. */ const promise1 = Promise.resolve(3); const promise2 = new Promise((resolve, reject) => setTimeout(reject, 100, 'foo')); const promises = [promise1, promise2];  Promise.allSettled(promises).   then((results) => results.forEach((result) => console.log(result)));  // expected output: >  { status: "fulfilled", value: 3 } >  { status: "rejected", reason: "foo" } 
  
==============================
3890 at  Tue Oct 12 2021 13:32:45 GMT+0100 (GMT+01:00)
==============================
