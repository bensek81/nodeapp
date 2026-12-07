==============================
 sort by object property javascript  
==============================
let list = [   {       name: "world"   },   {       name: "hello",   }, ];  // This doesn't account for if names are the same between objects let x = list.sort((a, b) => (a.name > b.name ? 1 : -1));  console.log(x);  /* [   {       name: "hello",   },   {       name: "world"   }, ]; */
arr.sort((x, y) => x.distance - y.distance);
function compareFirstNames( a, b ) {    if ( a.first_name < b.first_name ){      return -1;    }    if ( a.first_name > b.first_name ){      return 1;    }    return 0;  }    var people =[      {"first_name":"Carol", "age":29},      {"first_name":"Anna", "age":32},      {"first_name":"Bob", "age":32}  ];    people.sort( compareFirstNames ); //people is now sorted by first name from a-z
let x = list.sort((a, b) => (a.name > b.name ? 1 : -1));
function sortByDate( a, b ) {   if ( a.created_at < b.created_at ){     return -1;   }   if ( a.created_at > b.created_at ){     return 1;   }   return 0; }  myDates.sort(sortByDate);//myDates is not sorted.
var maxSpeed = {     car: 300,      bike: 60,      motorbike: 200,      airplane: 1000,     helicopter: 400,      rocket: 28800 }; var sortable = []; for (var vehicle in maxSpeed) {     sortable.push([vehicle, maxSpeed[vehicle]]); }  sortable.sort(function(a, b) {     return a[1] - b[1]; });  //[["bike", 60], ["motorbike", 200], ["car", 300], //["helicopter", 400], ["airplane", 1000], ["rocket", 28800]]
  
==============================
4444 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
