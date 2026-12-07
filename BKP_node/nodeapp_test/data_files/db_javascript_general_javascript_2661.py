==============================
 javascript sort on objects date  
==============================
array = [{   			id: 1, name: "test1", date: "2020-01-05", 			id: 2, name: "test2", date: "2020-01-02" 		}]  array.sort(function (a, b) { 	var dateA = new Date(a.date), dateB = new Date(b.date) 	return dateA - dateB });  console.log(array) //array is now sorted by date
const sortedActivities = activities.sort((a, b) => b.date - a.date) 
array.sort(function(a,b){   // Turn your strings into dates, and then subtract them   // to get a value that is either negative, positive, or zero.   return new Date(b.date) - new Date(a.date); });
  
==============================
2661 at  Tue Oct 12 2021 13:30:39 GMT+0100 (GMT+01:00)
==============================
