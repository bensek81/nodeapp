908

Mon Oct 04 2021 19:25:39 GMT+0100 (GMT+01:00)

  code-examples  javascript  is find one and update returning updated state?  ?

// Pass {new: true} if you want the updated result in the doc variable: Cat.findOneAndUpdate({age: 17}, {$set:{name:"Naomi"}}, {new: true}, (err, doc) => {     if (err) {         console.log("Something wrong when updating data!");     }      console.log(doc); });

