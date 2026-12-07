==============================
 javascript function to format phone number  
==============================
function formatPhoneNumber(phoneNumberString) {   var cleaned = ('' + phoneNumberString).replace(/\D/g, '')   var match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)   if (match) {     return '(' + match[1] + ') ' + match[2] + '-' + match[3]   }   return null } 
  
==============================
2296 at  Tue Oct 12 2021 13:30:02 GMT+0100 (GMT+01:00)
==============================
