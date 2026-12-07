==============================
 js write to json file  
==============================
const fs = require('fs'); const path = require('path');  let rawdata = fs.readFileSync(path.resolve(__dirname, 'student.json')); let student = JSON.parse(rawdata); console.log(student);
'use strict';  const fs = require('fs');  let student = {      name: 'Mike',     age: 23,      gender: 'Male',     department: 'English',     car: 'Honda'  };   let data = JSON.stringify(student, null, 2);  fs.writeFile('student-3.json', data, (err) => {     if (err) throw err;     console.log('Data written to file'); });  console.log('This is after the write call'); 
fs.writeFile ("file.json", JSON.stringify(data), function(err) {     if (err) throw err;     console.log('complete');     } );
var fs = require('fs');  var data = {} data.table = [] for (i=0; i <26 ; i++){    var obj = {        id: i,        square: i * i    }    data.table.push(obj) } fs.writeFile ("input.json", JSON.stringify(data), function(err) {     if (err) throw err;     console.log('complete');     } );
const fs = require('fs'); const data = {   data: "abc",   stuff: 10,   more_data: "1 2 3 4 3 2 1", }; const jsonString = JSON.stringify(data); fs.writeFile('./data.json', jsonString, err => {   if (err) {     console.log('Error writing file', err)   } else {     console.log('Successfully wrote file')   } });
const fs = require('fs'); const path = require('path');  let student = {      name: 'Mike',     age: 23,      gender: 'Male',     department: 'English',     car: 'Honda'  };   fs.writeFileSync(path.resolve(__dirname, 'student.json'), JSON.stringify(student)); 
  
==============================
3414 at  Tue Oct 12 2021 13:31:54 GMT+0100 (GMT+01:00)
==============================
