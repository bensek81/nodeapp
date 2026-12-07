==============================
 frameworks  nodejs  https.get module in nodejs  
==============================
const https = require('https')
const options = {
  hostname: 'whatever.com',
  port: 443,
  path: '/todos',
  method: 'GET'
}

const req = https.request(options, res => {
  console.log(`statusCode: ${res.statusCode}`)

  res.on('data', d => {
    process.stdout.write(d)
  })
})

req.on('error', error => {
  console.error(error)
})

req.end()  
==============================
339 at  Thu Oct 14 2021 20:40:37 GMT+0100 (GMT+01:00)
==============================
