==============================
 frameworks  nodejs  nodejs response is html not json data  
==============================
// use this after route not before route
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(resolve(process.cwd(), 'client/build')))
  app.get('*', (req, res) => {
    res.sendFile(resolve(process.cwd(), 'client/build/index.html'))
  })
}  
==============================
809 at  Thu Oct 14 2021 20:41:54 GMT+0100 (GMT+01:00)
==============================
