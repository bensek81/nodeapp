==============================
 javascript smooth scroll to anchor element  
==============================
//add smooth scrolling when clicking any anchor link  document.querySelectorAll('a[href^="#"]').forEach(anchor => {      anchor.addEventListener('click', function (e) {          e.preventDefault();          document.querySelector(this.getAttribute('href')).scrollIntoView({              behavior: 'smooth'          });      });  });  //<a href="#someOtherElementID"> Go to Other Element Smoothly </a>
  
==============================
2653 at  Tue Oct 12 2021 13:30:38 GMT+0100 (GMT+01:00)
==============================
