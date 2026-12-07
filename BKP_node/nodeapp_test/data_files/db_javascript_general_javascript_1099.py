==============================
 email validation regex  
==============================
const emailRegex = RegExp(     /^[a-zA-Z0-9.!#$%&&rsquo;*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/   );
function validateEmail(email) {     const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;     return re.test(String(email).toLowerCase()); }
let regex=/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-z]+)$/;
// Simple and very useful regex. Just Pass your email whare is email here const regex = /\S+@\S+\.\S+/ regex.test(email here)
^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$
python r"(^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$)" 
  
==============================
1099 at  Tue Oct 12 2021 13:27:55 GMT+0100 (GMT+01:00)
==============================
