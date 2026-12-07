==============================
 js contains class  
==============================
if(document.getElementById("myElmentID").classList.contains("hidden")){  // I have the 'hidden' class  }
if (myElement.classList.contains('someClassname')) {     // do something }
element.classList.contains('class');
function whatIsInAName(collection, source) {   // "What's in a name? that which we call a rose   // By any other name would smell as sweet.&rdquo;   // -- by William Shakespeare, Romeo and Juliet   var srcKeys = Object.keys(source);    return collection.filter(function(obj) {     return srcKeys.every(function(key) {       return obj.hasOwnProperty(key) && obj[key] === source[key];     });   }); }  // test here whatIsInAName(   [     { first: "Romeo", last: "Montague" },     { first: "Mercutio", last: null },     { first: "Tybalt", last: "Capulet" }   ],   { last: "Capulet" } );
  
==============================
3153 at  Tue Oct 12 2021 13:31:28 GMT+0100 (GMT+01:00)
==============================
