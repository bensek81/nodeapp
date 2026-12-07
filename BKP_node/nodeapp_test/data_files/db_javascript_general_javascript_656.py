==============================
 chart js rotating the x axis labels  
==============================
var myChart = new Chart(ctx, {     type: 'bar',     data: chartData,     options: {         scales: {             xAxes: [{                 ticks: {                     autoSkip: false,                     maxRotation: 90,                     minRotation: 90                 }             }]         }     } });
  
==============================
656 at  Tue Oct 12 2021 13:27:09 GMT+0100 (GMT+01:00)
==============================
