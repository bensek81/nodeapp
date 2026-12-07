==============================
 frameworks  nodejs  node js sleep between axios  
==============================
const bluebird = require('bluebird')

async function makeRequests (lines) {
  await bluebird.map(
    lines,
    async (line) => {
      const encodedLink = encodeURI(line.link)
      const response = await axios.get(encodedLink)
      // ...your response handling code here...
    },
    { concurrency: 3 }
  )
}

makeRequests(jsonParsed)
  
==============================
580 at  Thu Oct 14 2021 20:41:27 GMT+0100 (GMT+01:00)
==============================
