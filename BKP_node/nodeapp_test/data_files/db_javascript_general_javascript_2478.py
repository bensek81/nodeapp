==============================
 javascript number to words  
==============================
var num = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "); var tens = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");  function number2words(n){     if (n < 20) return num[n];     var digit = n;     if (n < 100) return tens[~~(n/10)-2] + (digit? "-" + num[digit]: "");     if (n < 1000) return num[~~(n/100)] +" hundred" + (n0 == 0? "": " and " + number2words(n0));     return number2words(~~(n/1000)) + " thousand" + (n00 != 0? " " + number2words(n00): ""); }
  
==============================
2478 at  Tue Oct 12 2021 13:30:21 GMT+0100 (GMT+01:00)
==============================
