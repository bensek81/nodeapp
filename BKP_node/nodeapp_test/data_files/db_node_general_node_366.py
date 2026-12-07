==============================
 frameworks  nodejs  isodate mongodb nodejs  
==============================
Ticket.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new moment().startOf('month').toDate()
        }
      }
    }
  ]).then(results => {
    // do something
  })  
==============================
366 at  Thu Oct 14 2021 20:40:40 GMT+0100 (GMT+01:00)
==============================
