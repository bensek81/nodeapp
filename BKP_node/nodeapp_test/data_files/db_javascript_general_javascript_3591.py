==============================
 mongodb check for array not empty query  
==============================
collection.find({ arrayElementName: { $exists: true, $not: {$size: 0} } })
  
==============================
3591 at  Tue Oct 12 2021 13:32:16 GMT+0100 (GMT+01:00)
==============================
