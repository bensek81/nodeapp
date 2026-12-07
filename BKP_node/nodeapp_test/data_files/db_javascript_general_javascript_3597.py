==============================
 mongoose count documents  
==============================
await model.countDocuments({ name: 'Florin' })
model.estimatedDocumentCount();
Adventure.countDocuments({ type: 'jungle' }, function (err, count) {   console.log('there are %d jungle adventures', count); });
  
==============================
3597 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
