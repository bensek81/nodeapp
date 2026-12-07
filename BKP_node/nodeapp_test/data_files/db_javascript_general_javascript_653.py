==============================
 chart js hide legend  
==============================
var myChart = new Chart(ctx, {    type: 'line',    data: data,    options: {       legend: {          display: false //This will do the task       }    } });
// How to implement a custom behaviour when clicking on a legend element var original = Chart.defaults.global.legend.onClick; Chart.defaults.global.legend.onClick = function(e, legendItem) {   /* do custom stuff here */   original.call(this, e, legendItem); };
  
==============================
653 at  Tue Oct 12 2021 13:27:09 GMT+0100 (GMT+01:00)
==============================
