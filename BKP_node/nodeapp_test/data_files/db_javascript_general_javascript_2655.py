==============================
 javascript sort alphabetically  
==============================
var items = ['r&eacute;serv&eacute;', 'premier', 'communiqu&eacute;', 'caf&eacute;', 'adieu', '&eacute;clair']; items.sort(function (a, b) {   return a.localeCompare(b); //using String.prototype.localCompare() });  // items is ['adieu', 'caf&eacute;', 'communiqu&eacute;', '&eacute;clair', 'premier', 'r&eacute;serv&eacute;']
arr.sort(function(a, b) {     return a === b ? 0 : a < b ? -1 : 1;   });
users.sort((a, b) => a.firstname.localeCompare(b.firstname))
// Alphabetically const ascending = data.sort((a, b) => a[field].localeCompare(b[field])) // Descending const descending = ascending.reverse() 
//sort array alphabetically objArray.sort(function(a, b) {    return a.localeCompare(b); });
var items = ['r&eacute;serv&eacute;', 'premier', 'communiqu&eacute;', 'caf&eacute;', 'adieu', '&eacute;clair']; items.sort((a, b) =>    a.localeCompare(b)//using String.prototype.localCompare() );
  
==============================
2655 at  Tue Oct 12 2021 13:30:39 GMT+0100 (GMT+01:00)
==============================
