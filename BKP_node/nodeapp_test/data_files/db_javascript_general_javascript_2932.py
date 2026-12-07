==============================
 jquery get src of image  
==============================
$('.img1 img').attr('src');
$('img').attr(src);
$('#imageContainerId').prop('src') 
readTextFile("file:///C:/your/path/to/file.txt");  function readTextFile(file) {     var rawFile = new XMLHttpRequest();     rawFile.open("GET", file, false);     rawFile.onreadystatechange = function ()     {         if(rawFile.readyState === 4)         {             if(rawFile.status === 200 || rawFile.status == 0)             {                 var allText = rawFile.responseText;                 alert(allText);             }         }     }     rawFile.send(null); }
  
==============================
2932 at  Tue Oct 12 2021 13:31:06 GMT+0100 (GMT+01:00)
==============================
