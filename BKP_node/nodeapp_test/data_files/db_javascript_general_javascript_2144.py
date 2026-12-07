==============================
 javascript check if undefined or null  
==============================
if( typeof myVar === 'undefined' || myVar === null ){     // myVar is undefined or null }
if(typeof comment === 'undefined') {    alert('Variable "comment" is undefined.');  } else if(comment === null){    alert('Variable "comment" is null.');  }
var myVar=null;    if(myVar === null){      //I am null;  }    if (typeof myVar === 'undefined'){      //myVar is undefined  }  
// simple check do the job if (myString) {  // comes here either myString is not null,  // or myString is not undefined,  // or myString is not '' (empty). }
// simple check do the job if (myVar) {  // comes here either myVar is not null,  // or myVar is not undefined,  // or myVar is not '' (empty string). }
var myVar=null;  if(myVar === null){     //I am null; }  if (typeof myVar === 'undefined'){     //myVar is undefined }
  
==============================
2144 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
