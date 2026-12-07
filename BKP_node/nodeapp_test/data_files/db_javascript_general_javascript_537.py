==============================
 axios try catch get error status cocxe  
==============================
     try {      	await axios.get('/bad-call')      } catch (error) {         const err = error as AxiosError         if (err.response) {            console.log(err.response.status)            console.log(err.response.data)         }         this.handleAxiosError(error)      }
  
==============================
537 at  Tue Oct 12 2021 13:26:56 GMT+0100 (GMT+01:00)
==============================
