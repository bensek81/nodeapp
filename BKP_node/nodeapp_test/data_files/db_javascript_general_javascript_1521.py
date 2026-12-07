==============================
 how get a json object from an api in javascript  
==============================
let url = 'https://example.com';  fetch(url) .then(res => res.json()) .then((out) => {   console.log('Checkout this JSON! ', out); }) .catch(err => { throw err });
  
==============================
1521 at  Tue Oct 12 2021 13:28:42 GMT+0100 (GMT+01:00)
==============================
