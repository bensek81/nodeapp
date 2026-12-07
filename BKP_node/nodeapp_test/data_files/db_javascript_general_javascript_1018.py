==============================
 discord bot javascript remove user data in array  
==============================
case 'remove' :     var remove = function(removeID){         var index = array.indexOf(removeID);         if (index>-1) {             array.splice(index, 1);         }     }     remove(args[1]);     break; //this code removes a specific value the user entered in an array i.e. !remove (the value here)
  
==============================
1018 at  Tue Oct 12 2021 13:27:47 GMT+0100 (GMT+01:00)
==============================
