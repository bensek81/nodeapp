==============================
 get parameter from the actual url javascript  
==============================
// https://testsite.com/users?page=10&pagesize=25&order=asc const urlParams = new URLSearchParams(window.location.search); const pageSize = urlParams.get('pageSize');
www.test.com/t.html?a=1&b=3&c=m2-m3-m4-m5 
__code-examples__javascript__get_parameter_from_the_actual_url_javascript__?
// https://testsite.com/users?page=10&pagesize=25&order=asc const urlParams = new URLSearchParams(window.location.search); const pageSize = urlParams.get('pageSize');
www.test.com/t.html?a=1&b=3&c=m2-m3-m4-m5 
  
==============================
1397 at  Tue Oct 12 2021 13:28:30 GMT+0100 (GMT+01:00)
==============================
