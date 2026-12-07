==============================
 why querySelectorAll doesn't let addEventListeners  
==============================
/* Adding animation to a class called home */  const home= document.querySelector('.home') const animate= document.querySelectorAll('.class_name');  animate.forEach(any_name =>     any_name.addEventListener('click', function () {         home.style.animation = "your animation"; }));
  
==============================
4730 at  Tue Oct 12 2021 13:34:12 GMT+0100 (GMT+01:00)
==============================
