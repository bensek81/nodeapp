==============================
 update field name in mongodb  
==============================
// false,true is set for =>{upsert:false, multi:true} db.foo.update({}, {$rename:{"name.additional":"name.last"}}, false, true);   
db.students.updateMany( {}, { $rename: { "nmae": "name" } } ) 
  
==============================
4602 at  Tue Oct 12 2021 13:33:56 GMT+0100 (GMT+01:00)
==============================
