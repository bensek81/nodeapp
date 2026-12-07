==============================
 frameworks  nodejs  node js parse large csv files  
==============================
// npm i papaparse

// Parse CSV string
var data = Papa.parse(csv);

// Convert back to CSV
var csv = Papa.unparse(data);

// Parse local CSV file
Papa.parse(file, {
	complete: function(results) {
		console.log("Finished:", results.data);
	}
});

// Stream big file in worker thread
Papa.parse(bigFile, {
	worker: true,
	step: function(results) {
		console.log("Row:", results.data);
	}
});  
==============================
557 at  Thu Oct 14 2021 20:41:16 GMT+0100 (GMT+01:00)
==============================
