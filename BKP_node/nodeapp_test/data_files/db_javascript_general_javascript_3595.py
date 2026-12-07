==============================
 mongodb query to check empty array  
==============================
collection.find({ arrayElementName: { $exists: true, $not: {$size: 0} } })
db.collection.update({}, { $set : {'myArray': [] }} , {multi:true} ) 
  
==============================
3595 at  Tue Oct 12 2021 13:32:16 GMT+0100 (GMT+01:00)
==============================
