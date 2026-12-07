==============================
 return random rows sqlite  
==============================
// Use db.all() let Query = `SELECT * FROM Table ORDER BY RANDOM() LIMIT 3;` db.all(Query, (err, data) => {     if (err) {         console.log(err)         return;     }     if (data) {         console.log(data)     } else {         console.log("Not Enough Data")     } })
  
==============================
4281 at  Tue Oct 12 2021 13:33:24 GMT+0100 (GMT+01:00)
==============================
