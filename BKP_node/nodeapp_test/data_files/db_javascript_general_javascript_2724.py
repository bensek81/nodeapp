==============================
 javascript truncate with ellipsis  
==============================
function truncate_with_ellipsis(s,maxLength) {    if (s.length > maxLength) {       return s.substring(0, maxLength) + '...';    }    return s; }; alert(truncate_with_ellipsis("hello how are you today?",9));//hello how...
  
==============================
2724 at  Tue Oct 12 2021 13:30:45 GMT+0100 (GMT+01:00)
==============================
