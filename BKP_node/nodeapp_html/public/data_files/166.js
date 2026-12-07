166

Tue Oct 12 2021 10:39:08 GMT+0000 (temps universel coordonné)

 Uncaught ReferenceError: $ is not defined

< script src = "https://code.jquery.com/jquery-1.9.1.js" > < /script> <script src="path-para-seu-script"></script >
    You should put the references to the jquery scripts first. < script src = "jquery-3.5.1.js" > < /script> <script type="text/javascript
" src="
script.js "></script> <
    script src = "https://ajax.googleapis.com/ajax/libs/jquery/1.7.1/jquery.min.js"
type = "text/javascript" > < /script>
jQuery must be loaded first before your script.example: < script src = "path/to/jquery.js" > < /script> <!-- or using CDN is up to you  --> <script type="text/javascript
"> 	// your script here... </script>
make sure that your jquery script is being loaded before every other script
    <
    script src = "//ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js" > < /script>

