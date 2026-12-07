==============================
 Done button press event ReactJS keyboard PWA  
==============================
The keyboard is handled by the OS (ios), it means that there are no Js events, but there are some work around to let you know when the keyboard is dismissed. Those are some suggestions:  Use Focus Events : onFocus and onBlur on your inputs Listen on resize event in the App root component window.addEventListener('resize', updateSize);
  
==============================
74 at  Tue Oct 12 2021 13:26:07 GMT+0100 (GMT+01:00)
==============================
