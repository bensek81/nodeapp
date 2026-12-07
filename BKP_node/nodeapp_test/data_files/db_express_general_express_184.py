==============================
express  generate express app  
==============================
npm i express -g

express --view=pug myappconst express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => res.send('Hello World!'))

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))
## Command
$ npx express-generator

: 'For earlier Node versions, install the application generator as a global
npm package and then launch it':
$ npm install -g express-generator
$ express

## Display the command options with the -h option:
$ express -hnpx express-generator$ npx express-generator
  
==============================
184 at  Fri Oct 22 2021 12:16:12 GMT+0100 (GMT+01:00)
==============================
