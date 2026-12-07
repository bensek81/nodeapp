==============================
 Dynamically load external JavaScript CDN  
==============================
const loadGoogleMaps = (callback) => {   const existingScript = document.getElementById('googleMaps');    if (!existingScript) {     const script = document.createElement('script');     script.src = 'https://maps.googleapis.com/maps/api/js?key=<API Key>&libraries=places';     script.id = 'googleMaps';     document.body.appendChild(script);      script.onload = () => {       if (callback) callback();     };   }    if (existingScript && callback) callback(); };
  
==============================
192 at  Mon Oct 11 2021 12:22:16 GMT+0100 (GMT+01:00)
==============================
