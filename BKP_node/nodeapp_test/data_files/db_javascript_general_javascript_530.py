==============================
 axios cdn  
==============================
<script src="https://unpkg.com/axios/dist/axios.min.js"></script>
// Axios CDN minified version 0.21.1 <script src="https://cdnjs.cloudflare.com/ajax/libs/axios/0.21.1/axios.min.js" integrity="sha512-bZS47S7sPOxkjU/4Bt0zrhEtWx0y0CRkhEp8IckzK+ltifIIE9EMIMTuT/mEzoIMewUINruDBIR/jJnbguonqQ==" crossorigin="anonymous"></script>  // axios is promise based HTTP client for the browser and node.js
const FormData = require('form-data');   const form = new FormData(); form.append('my_field', 'my value'); form.append('my_buffer', new Buffer(10)); form.append('my_file', fs.createReadStream('/foo/bar.jpg'));  axios.post('https://example.com', form, { headers: form.getHeaders() })
  
==============================
530 at  Tue Oct 12 2021 13:26:56 GMT+0100 (GMT+01:00)
==============================
