==============================
 javascript auto hide navbar  
==============================
$(window).click(function(e) {      if($(".navbar-collapse").hasClass("show")){        $('.navbar-collapse').removeClass("show");         e.preventDefault();        } });   $('.navbar-collapse').click(function(event){       event.stopPropagation(); });  // use 'navbar-collapse' on your navbar
  
==============================
2089 at  Tue Oct 12 2021 13:29:40 GMT+0100 (GMT+01:00)
==============================
