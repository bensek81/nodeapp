==============================
 remove property mongodb  
==============================
db.myCollection.update({}, {$unset: {fieldToRemove:1}} , {multi: true});
  
==============================
4237 at  Tue Oct 12 2021 13:33:20 GMT+0100 (GMT+01:00)
==============================
