==============================
 frameworks  nodejs  how to project specific field mongodb nodejs  
==============================
db.inventory.find( { status: "A" }, { item: 1, status: 1 } )db.inventory.find( { status: "A" }, { item: 1, status: 1 } )
//1 to show and 0 to hide
//_id always included need to be set to 0 if not needed
db.inventory.find( { age: "10" }, { _id: 0 ,  age: 1, user: { name: 1 } } )  
==============================
294 at  Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)
==============================
