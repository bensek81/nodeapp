==============================
 chartjs start at 0  
==============================
// v3.0+ new Chart(ctx, {   type: 'line',   data: data,   options: {     scales: {       y: {         min: 0       }     }   } }  // v2.0 new Chart(ctx, { 	type: 'line',     data: data,     options: {     	scales: {         	yAxes: [{             	ticks: {                 	beginAtZero: true             	}         	}]     	} 	} }) 
  
==============================
663 at  Tue Oct 12 2021 13:27:10 GMT+0100 (GMT+01:00)
==============================
