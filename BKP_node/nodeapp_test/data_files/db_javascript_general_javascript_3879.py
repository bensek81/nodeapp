==============================
 prime factorization javascript  
==============================
function primeFactors(n){   var factors = [],        divisor = 2;    while(n>2){     if(n % divisor == 0){        factors.push(divisor);         n= n/ divisor;     }     else{       divisor++;     }        }   return factors; }
function primeFactors(n){   var factors = [],        divisor = 2;      while(n>=2){     if(n % divisor == 0){        factors.push(divisor);         n= n/ divisor;     }     else{       divisor++;     }        } 	//contains duplicates, you should Array.prototype.filter() them out   return factors; } 
  
==============================
3879 at  Tue Oct 12 2021 13:32:44 GMT+0100 (GMT+01:00)
==============================
