==============================
 chartjs line and bar order  
==============================
var mixedChart = new Chart(ctx, {    type: 'bar',    data: {        datasets: [{            label: 'Bar Dataset',            data: [10, 20, 30, 40],            // this dataset is drawn below            order: 2        }, {            label: 'Line Dataset',            data: [10, 10, 10, 10],            type: 'line',            // this dataset is drawn on top            order: 1        }],        labels: ['January', 'February', 'March', 'April']    },    options: options });
var mixedChart = new Chart(ctx, {     type: 'bar',     data: {         datasets: [{             label: 'Bar Dataset',             data: [10, 20, 30, 40],             // this dataset is drawn below             order: 1         }, {             label: 'Line Dataset',             data: [10, 10, 10, 10],             type: 'line',             // this dataset is drawn on top             order: 2         }],         labels: ['January', 'February', 'March', 'April']     },     options: options });
  
==============================
660 at  Tue Oct 12 2021 13:27:10 GMT+0100 (GMT+01:00)
==============================
