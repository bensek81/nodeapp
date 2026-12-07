82

Tue Oct 12 2021 11:36:32 GMT+0000 (temps universel coordonné)

 Anagram

def isAnagram(A, B): if sorted(A) == sorted(B): print("Yes")
else :print("No") isAnagram("earth", "heart") #Output: Yes #Hope this helps: )
#take user input String1 = input('Enter the 1st string :') String2 = input('Enter the 2nd string :') #check
if length matches
if len(String1) != len(String2): #if False print('Strings are not anagram')
else :#sorted
function sort string by characters String1 = sorted(String1) String2 = sorted(String2) #check
if now strings matches
if String1 == String2: #if True print('Strings are anagram')
else :print('Strings are not anagram')
const anagram = (str1, str2) => {
    return str1.toLowerCase().split('').sort().join('') === str2.toLowerCase().split('').sort().join('');
};
let test = anagram('Regallager', 'Lagerregal');
console.log(test);

