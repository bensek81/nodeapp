2030

Mon Oct 04 2021 19:28:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  update field name in mongodb  ?

// false,true is set for =>{upsert:false, multi:true} db.foo.update({}, {$rename:{"name.additional":"name.last"}}, false, true);   
db.students.updateMany({}, {
    $rename: {
        "nmae": "name"
    }
})

