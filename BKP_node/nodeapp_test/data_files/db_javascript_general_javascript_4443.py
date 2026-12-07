==============================
 sort by date js  
==============================
array = [{   			id: 1, name: "test1", date: "2020-01-05", 			id: 2, name: "test2", date: "2020-01-02" 		}]  array.sort(function (a, b) { 	var dateA = new Date(a.date), dateB = new Date(b.date) 	return dateA - dateB });  console.log(array) //array is now sorted by date
array.sort((a,b) =>  new Date(b.date) - new Date(a.date)); 
const sortedActivities = activities.sort((a, b) => b.date - a.date) 
const activities = [   { title: 'Hiking', date: new Date('2019-06-28') },   { title: 'Shopping', date: new Date('2019-06-10') },   { title: 'Trekking', date: new Date('2019-06-22') } ] 
const sortedActivities = activities.slice().sort((a, b) => b.date - a.date) 
array.sort(function(o1,o2){   if (sort_o1_before_o2)    return -1;   else if(sort_o1_after_o2) return  1;   else                      return  0; });
  
==============================
4443 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
