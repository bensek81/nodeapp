286

Mon Oct 04 2021 19:24:28 GMT+0100 (GMT+01:00)

  code-examples  javascript  chart.js y axis maximum value  ?

var options = {
        scales: {
            yAxes: [{
                        display: true,
                        ticks: {
                            beginAtZero: true, // minimum value will be 0.               	// <=> //               	min: 0,               	max: 10,               	stepSize: 1 // 1 - 2 - 3 ...             }         }]     } }; 
                            var options = {
                                    scales: {
                                        yAxes: [{
                                                    display: true,
                                                    ticks: {
                                                        suggestedMin: 0, // minimum will be 0, unless there is a lower value.                 // OR //                 beginAtZero: true   // minimum value will be 0.             }         }]     } };

