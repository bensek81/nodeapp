==============================
 count vowels in javascript  
==============================
const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];  function countVowels(sentence) {   let counts = 0;   for(let i = 0; i < vowels.length; i++) {     if(vowels.includes(sentence[i])) {       counts++;     }   }   return console.log(counts); }  countVowels('Hello World'); countVowels('AaEeIiOoUu'); countVowels('aaaaa');
const vowelCount = str => {   let vowels = /[aeiou]/gi;   let result = str.match(vowels);   let count = result.length;    console.log(count); };
function getCount(str) { let vowelList = 'AEIOUaeiou' let vowelsCount = 0;   for(var i = 0; i < str.length ; i++)   {     if (vowelList.indexOf(str[i]) !== -1)     {       vowelsCount += 1;     }   }   return vowelsCount; } 
function countVowels(str) {   return str.match(/[aeiou]/g).length; }
	var name = userInput[0];     var count =0;   	function findvowel(name)     {     	var vowel = ['a','e','i','o','u','A','E','I','O','U'];       	for(i=0;i<name.length;i++)       	{       		if(vowel.includes(name[i]))         	{           		count++;         	}       	}       	return count;     }        console.log(findvowel(name));
  
==============================
849 at  Tue Oct 12 2021 13:27:30 GMT+0100 (GMT+01:00)
==============================
