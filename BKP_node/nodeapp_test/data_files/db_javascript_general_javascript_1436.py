==============================
 get value from url  
==============================
// www.example.com/users?token=12345  let params = (new URL(document.location)).searchParams; let token = params.get("token"); // 12345
// view.jsp?id=101 let queryString = window.location.search;  let urlParams = new URLSearchParams(queryString); let opportunity_id = urlParams.get('id');
const queryString = window.location.search; const urlParams = new URLSearchParams(queryString); const code = urlParams.get('code')
var url_string = "http://www.example.com/t.html?a=1&b=3&c=m2-m3-m4-m5"; //window.location.href var url = new URL(url_string); var c = url.searchParams.get("c"); console.log(c);
examplepage.php?var1=value&var2=value
  
==============================
1436 at  Tue Oct 12 2021 13:28:34 GMT+0100 (GMT+01:00)
==============================
