==============================
 js check if date is today  
==============================
const isToday = (someDate) => {   const today = new Date()   return someDate.getDate() == today.getDate() &&     someDate.getMonth() == today.getMonth() &&     someDate.getFullYear() == today.getFullYear() } 
  
==============================
3133 at  Tue Oct 12 2021 13:31:26 GMT+0100 (GMT+01:00)
==============================
