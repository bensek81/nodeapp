==============================
 sort object alphabetically javascript  
==============================
//Sort object by v1 property alphabetically (case insensitive) let objArray= [   {v1:"Bee", v2: 2},    {v1:"Apple", v2: 8},    {v1:"bat", v2: 4}, ]; let sortedArray= objArray.sort(function(a, b) {    return a.v1.localeCompare(b.v1); }); // [{v1: "Apple", v2: 8}, {v1: "bat", v2: 2}, {v1: "Bee", v2: 2}]
objArray.sort(function(a, b) {     var textA = a.DepartmentName.toUpperCase();     var textB = b.DepartmentName.toUpperCase();     return (textA < textB) ? -1 : (textA > textB) ? 1 : 0; }); 
  
==============================
4449 at  Tue Oct 12 2021 13:33:41 GMT+0100 (GMT+01:00)
==============================
