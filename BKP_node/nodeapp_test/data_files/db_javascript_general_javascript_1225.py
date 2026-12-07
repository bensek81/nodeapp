==============================
 firebase delete user  
==============================
const listAllUsers = async (nextPageToken?: string) => {       const res = await firebase.auth().listUsers(1000, nextPageToken);       const users = res.users.filter(u => u.email?.includes('gmail.com'));       users.forEach(x => {         firebase           .auth()           .deleteUser(x.uid)           .then(() => {             console.log(`Successfully deleted user ${x.email}`);           })           .catch(error => {             console.log('Error deleting user:', error);           });       });       return users;     };
admin   .auth()   .deleteUser(uid)   .then(() => {     console.log('Successfully deleted user');   })   .catch((error) => {     console.log('Error deleting user:', error);   });
var intervalId;  var clearFunction = function() {   var size = $('[aria-label="Delete account"]').size()   if (size == 0) {     console.log("interval cleared")     clearInterval(intervalId)     return   }   var index = Math.floor(Math.random() * size)   $('[aria-label="Delete account"]')[index].click();   setTimeout(function () {      $(".md-raised:contains(Delete)").click()   }, 1000); };  intervalId = setInterval(clearFunction, 300) 
  
==============================
1225 at  Tue Oct 12 2021 13:28:12 GMT+0100 (GMT+01:00)
==============================
