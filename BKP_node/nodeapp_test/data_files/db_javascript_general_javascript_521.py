==============================
 auto scroll to bottom of page js  
==============================
window.scrollTo(0,document.body.scrollHeight);
const scrollToTop = () => {   const scrollTopButton = document.getElementById('scrollTopButton');    scrollTopButton.addEventListener('click', () => {     window.scrollTo(0, document.body.scrollHeight);   }); };
  
==============================
521 at  Tue Oct 12 2021 13:26:55 GMT+0100 (GMT+01:00)
==============================
