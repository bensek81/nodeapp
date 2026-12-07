==============================
 chartjs y axis prefix  
==============================
var options = {     scales: {         yAxes: [             {                 ticks: {                     callback: function(label, index, labels) {                         return label/1000+'k';                     }                 },                 scaleLabel: {                     display: true,                     labelString: '1k = 1000'                 }             }         ]     } }
  
==============================
664 at  Tue Oct 12 2021 13:27:10 GMT+0100 (GMT+01:00)
==============================
