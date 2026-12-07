==============================
 get device type using javascript  
==============================
const getDeviceType = () => {   const ua = navigator.userAgent;   if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {     return "tablet";   }   if (     /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(       ua     )   ) {     return "mobile";   }   return "desktop"; }; 
window.navigator.userAgent
  
==============================
1351 at  Tue Oct 12 2021 13:28:25 GMT+0100 (GMT+01:00)
==============================
