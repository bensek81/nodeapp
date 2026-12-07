==============================
 how to validate file extension in javascript  
==============================
//If your code above is simply trying to get the file extension of the filename then you can split the filename to an array by . and then use pop(). You can also put the valid extensions in an array and use indexOf() to check for validity. Try this:  var validExt = [ 'pdf', 'jpg', 'png' ]; var ext = this.value.split('.').pop();  if (validExt.indexOf(ext.toLowerCase()) == -1) {     alert('Not allowed file type');     this.value = ''; }
  
==============================
1875 at  Tue Oct 12 2021 13:29:18 GMT+0100 (GMT+01:00)
==============================
