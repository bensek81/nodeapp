==============================
 javascript split by comma  
==============================
<script> var names = 'Harry,John,Clark,Peter,Rohn,Alice'; var nameArr = names.split(','); console.log(nameArr);   // Accessing individual values alert(nameArr[0]); // Outputs: Harry alert(nameArr[1]); // Outputs: John alert(nameArr[nameArr.length - 1]); // Outputs: Alice   var str = 'Hello World!'; var chars = str.split(''); console.log();   // Accessing individual values alert(chars[0]); // Outputs: H alert(chars[1]); // Outputs: e alert(chars[chars.length - 1]); // Outputs: ! </script>
input.split(/[ ,]+/); //splits string using RegEx on a space OR a comma
// bad example https://stackoverflow.com/questions/6484670/how-do-i-split-a-string-into-an-array-of-characters/38901550#38901550  var arr = foo.split('');  console.log(arr); // ["s", "o", "m", "e", "s", "t", "r", "i", "n", "g"]
string fruit = "Apple,Banana,Orange,Strawberry"; string[] split = fruit.Split(',');
  
==============================
2669 at  Tue Oct 12 2021 13:30:40 GMT+0100 (GMT+01:00)
==============================
