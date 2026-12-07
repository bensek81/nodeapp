==============================
 javascript log error without traceback  
==============================
try {   // code that throws error   throw new Error("The message"); } catch (error) {   // this will log just the error's message   console.error(error.message); }  // output: "The message"
  
==============================
2437 at  Tue Oct 12 2021 13:30:16 GMT+0100 (GMT+01:00)
==============================
