==============================
 jquery ajax get  
==============================
$.ajax({     	url: "www.site.com/page",     	success: function(data){      	    $('#data').text(data);     	},     	error: function(){     		alert("There was an error.");     	}     });
$.ajax({   type: "POST",   url: url,   data: data,   success: success,   dataType: dataType }); 
$.ajax({   method: "POST",   url: "some.php",   data: { name: "John", location: "Boston" } })  
jQuery get() Method The jQuery get() method sends asynchronous http GET request to the server and retrieves the data.  Syntax: $.get(url, [data],[callback]); Parameters Description:  url: request url from which you want to retrieve the data data: data to be sent to the server with the request as a query string callback: function to be executed when request succeeds The following example shows how to retrieve data from a text file.  Example: jQuery get() Method $.get('/data.txt',  // url       function (data, textStatus, jqXHR) {  // success callback           alert('status: ' + textStatus + ', data:' + data);     }); In the above example, first parameter is a url from which we want to retrieve the data. Here, we want to retrieve data from a txt file located at mydomain.com/data.txt. Please note that you don't need to give base address.
 let xhr = new XMLHttpRequest();  xhr.open("GET", "une/url");  xhr.responseType = "json";  xhr.send();  xhr.onload = function(){     if (xhr.status != 200){          alert("Erreur " + xhr.status + " : " + xhr.statusText);     }else{          alert(xhr.response.length + " octets  t&eacute;l&eacute;charg&eacute;s\n" + JSON.stringify(xhr.response));     } };  xhr.onerror = function(){     alert("La requ&ecirc;te a &eacute;chou&eacute;"); };  xhr.onprogress = function(event){     if (event.lengthComputable){         alert(event.loaded + " octets re&ccedil;us sur un total de " + event.total);     } };
const xhttp = new XMLHttpRequest(); xhttp.onload = function() {     document.getElementById("demo").innerHTML = this.responseText; } xhttp.open("GET", URL); xhttp.send();
  
==============================
2805 at  Tue Oct 12 2021 13:30:53 GMT+0100 (GMT+01:00)
==============================
