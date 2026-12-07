1559

Mon Oct 04 2021 19:27:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  mask date of birth/ dob in  javascript  ?

maskDate(date) { // console.log(date);     var dateVar = new Date(date);     // console.log("XX/XX/"+ dateVar.getFullYear().toString().substr(-2));     return "XX/XX/"+ dateVar.getFullYear().toString().substr(-2);   }

