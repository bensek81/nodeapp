==============================
 your company assigns each customer a membership id  
==============================
//your company assigns each customer a membership id function createCheckDigit(membershipId) {   let arr = membershipId.split('');   while (arr.length > 1) {     arr = arr.reduce((count, item) => {       return count + parseInt(item);     },0);     arr = arr.toString().split('');   }   return arr[0]; }   console.log(createCheckDigit("55555"));
  
==============================
4771 at  Tue Oct 12 2021 13:34:16 GMT+0100 (GMT+01:00)
==============================
