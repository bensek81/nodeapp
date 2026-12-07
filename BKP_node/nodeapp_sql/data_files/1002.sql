1002

Tue Oct 12 2021 10:55:16 GMT+0100 (GMT+01:00)

 filter

select * from   toys where  toy_name ='Sir Stripypants' OR colour ='blue' 	   AND price = 6;
function isBigEnough(value) {   return value >= 10 }  let filtered = [12, 5, 8, 130, 44].filter(isBigEnough) // filtered is [12, 130, 44] 
df_filtered = df[(df.Price > 500000) & (df.Rooms > 3)]df_filtered.head()
select toy_name from   toys where  toy_name like '%B%;
const array = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];   function isPrime(num) {   for (let i = 2; num > i; i++) {     if (num % i == 0) {       return false;     }   }   return num > 1; }  console.log(array.filter(isPrime)); // [2, 3, 5, 7, 11, 13]
select * from   toys where  colour in ('red','blue') 	   AND price >= 6 AND price < 14.22;
select toy_name from   toys where colour <> 'GREEN' AND price <> 6

