==============================
 javascript intl collator  
==============================
console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('de').compare)); console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('sv').compare));  // ['a', '&auml;', 'b', 'z'] // ['a', 'b', 'z', '&auml;']
  
==============================
2406 at  Tue Oct 12 2021 13:30:13 GMT+0100 (GMT+01:00)
==============================
