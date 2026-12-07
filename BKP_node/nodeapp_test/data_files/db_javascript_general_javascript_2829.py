==============================
 jquery change text of div  
==============================
$('#dialog_title_span').text("new dialog title"); 
$(yourElement).html("New text"); //sets yourElement innerHTML to "New text" var text = $(yourElement).html(); //html() returns the text inside yourElement if you pass no parameters
const copiedText = $('#element').text();
$('#one span').text('Hi I am replace');
.text("new text")
<!doctype html> <html lang="en"> <head>   <meta charset="utf-8">   <title>text demo</title>   <style>   p {     color: blue;     margin: 8px;   }   </style>   <script src="https://code.jquery.com/jquery-3.5.0.js"></script> </head> <body>   <p>Test Paragraph.</p>   <script> $( "p" ).text( "<b>Some</b> new text." ); </script>   </body> </html> 
  
==============================
2829 at  Tue Oct 12 2021 13:30:56 GMT+0100 (GMT+01:00)
==============================
