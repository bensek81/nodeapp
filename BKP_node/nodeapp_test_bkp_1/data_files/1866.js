1866

Mon Oct 04 2021 19:28:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  remove non letters from a string javascript  ?

// remove non-letters from a string function lettersOnly(str) { 	return str.replace(/[^a-zA-Z]/g,"");    //or return str.match(/[a-z]/gi).join(');    //or return str.replace(/[^a-z]/gi,"");  }  console.log(lettersOnly("R!=:~0o0./c&}9k`60=y"));		//"Rocky" console.log(lettersOnly("^,]K|@56a![0{2m>b1&4i4"));	//"Bambi" console.log(lettersOnly("^U)6$22>8p)."));				//"Up"

