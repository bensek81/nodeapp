==============================
 queryselector data attribute  
==============================
document.querySelectorAll(`[data-name*="funnel-chart-percent"]`)
document.querySelector(`[data-price="50"]`)
    <!DOCTYPE html>     <html>         <head></head>         <body>             <p data-foo="0"></p>             <h6 data-foo="1"></h6>             <script>                 var a = document.querySelectorAll('[data-foo]');                  for (var i in a) if (a.hasOwnProperty(i)) {                     alert(a[i].getAttribute('data-foo'));                 }             </script>         </body>     </html> 
//javascript get html data attribute
data attribute in jquery   For setting attribute data to the element Html <p id="assign">Assigning data attribute</p> jquery $("#assign").data("title","firstparagraph");  Output: <p id="assign" data-title="firstparagraph">Assigning data attribute</p>  For getting attribute data from the element Html <p id="assign" data-title="firstparagraph">Assigning data attribute</p> jquery console.log($("#assign").data("title")); console.log($("#assign").data());  Output: firstparagraph { title: firstparagraph }
  
==============================
3919 at  Tue Oct 12 2021 13:32:48 GMT+0100 (GMT+01:00)
==============================
