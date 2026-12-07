==============================
express  expressjs4 async  
==============================
app.post('/signup', async(req, res, next) => {
  async function runAsync () {
    await firstThing()
    await secondThing()
  }

  runAsync()
    .catch(next)
})
  
==============================
168 at  Fri Oct 22 2021 12:16:11 GMT+0100 (GMT+01:00)
==============================
