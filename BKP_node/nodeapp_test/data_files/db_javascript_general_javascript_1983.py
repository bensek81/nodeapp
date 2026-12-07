==============================
 intl collator  
==============================
console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('de').compare)); console.log(['b', 'a', 'z', '&auml;'].sort(new Intl.Collator('sv').compare));  // ['a', '&auml;', 'b', 'z'] // ['a', 'b', 'z', '&auml;']
  
==============================
1983 at  Tue Oct 12 2021 13:29:29 GMT+0100 (GMT+01:00)
==============================
