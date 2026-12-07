2117

Mon Oct 04 2021 19:28:32 GMT+0100 (GMT+01:00)

  code-examples  javascript  your company assigns each customer a membership id  ?

//your company assigns each customer a membership id function createCheckDigit(membershipId) {   let arr = membershipId.split(');   while (arr.length > 1) {     arr = arr.reduce((count, item) => {       return count + parseInt(item);     },0);     arr = arr.toString().split(');   }   return arr[0]; }   console.log(createCheckDigit("55555"));

