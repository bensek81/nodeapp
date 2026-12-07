161

Tue Oct 12 2021 10:12:18 GMT+0000 (temps universel coordonné)

 How to display MySQL data dynamically using jQuery and PHP

< html > < head > < script type = "text/javascript" >
    var auto_refresh = setInterval(function() {
        $('#body').load('wordscount.php').fadeIn("slow");
    }, 10000); // refresh every 10000 milliseconds     </script>  </head>  <body>      <div id='content'></div>  </body>

