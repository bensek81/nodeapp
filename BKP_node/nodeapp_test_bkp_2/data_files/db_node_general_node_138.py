==============================
 frameworks  nodejs  define maxmum size of schema field in nodejs  
==============================
db.createCollection("people", {
   validator: {
      $jsonSchema: {
         bsonType: "object",
         required: [ "name" ],
         properties: {
            name: {
               bsonType: ["string"],
               description: "must be a string"
            },
            friends: {
               bsonType: ["array"],
               items : { bsonType: ["string"] },
               minItems: 0,
               maxItems: 10,
               description: "must be a array of string and max is 10"
            }
         }
      }
   }
});  
==============================
138 at  Thu Oct 14 2021 20:40:00 GMT+0100 (GMT+01:00)
==============================
