==============================
 javascript sort using location  
==============================
console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('de').compare)); console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('sv').compare));  // ['a', '&auml;', 'b', 'z'] // ['a', 'b', 'z', '&auml;']
  
==============================
2663 at  Tue Oct 12 2021 13:30:39 GMT+0100 (GMT+01:00)
==============================
