==============================
 js axios progress  
==============================
upload(files) {   const config = {     onUploadProgress: function(progressEvent) {       var percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)       console.log(percentCompleted)     }   }    let data = new FormData()   data.append('file', files[0])    axios.put('/endpoint/url', data, config)     .then(res => console.log(res))     .catch(err => console.log(err)) }
  
==============================
3118 at  Tue Oct 12 2021 13:31:25 GMT+0100 (GMT+01:00)
==============================
