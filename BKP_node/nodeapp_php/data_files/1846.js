1846

Mon Oct 04 2021 19:28:00 GMT+0100 (GMT+01:00)

  code-examples  javascript  regex to check the phone number javascript  ?

My regex of choice is: /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/im
Valid formats: (123) 456 - 7890(123) 456 - 7890 123 - 456 - 7890 123.456 .7890 1234567890 + 31636363634 075 - 63546725
//To check that the phone number is of 10 digits let regex=/^[0-9]{10}$/;

