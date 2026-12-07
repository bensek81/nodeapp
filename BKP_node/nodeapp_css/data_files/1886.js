1886

Mon Oct 04 2021 19:28:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  return random rows sqlite  ?

// Use db.all() let Query = `SELECT * FROM Table ORDER BY RANDOM() LIMIT 3;` db.all(Query, (err, data) => {     if (err) {         console.log(err)         return;     }     if (data) {         console.log(data)     } else {         console.log("Not Enough Data")     } })

