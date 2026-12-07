==============================
 javascript search in object array  
==============================
let arr = [     { name:"string 1", value:"this", other: "that" },     { name:"string 2", value:"this", other: "that" } ];  let obj = arr.find(o => o.name === 'string 1');  console.log(obj);
myArray.findIndex(x => x.id === '45');
var __POSTS = [  	{ id: 1, title: 'Apple', description: 'Description of post 1' },  	{ id: 2, title: 'Orange', description: 'Description of post 2' },  	{ id: 3, title: 'Guava', description: 'Description of post 3' },  	{ id: 4, title: 'Banana', description: 'Description of post 4' } ];  var __FOUND = __POSTS.find(function(post, index) { 	if(post.title == 'Guava') 		return true; });  // On success __FOUND will contain the complete element (an object) // On failure it will contain undefined   console.log(__FOUND); // { id: 3, title: 'Guava', description: 'Description of post 3' } 
  
==============================
2626 at  Tue Oct 12 2021 13:30:36 GMT+0100 (GMT+01:00)
==============================
