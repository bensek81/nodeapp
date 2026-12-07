==============================
 regex password  
==============================
r'^   (?=.*[A-Z])       // should contain at least one upper case   (?=.*[a-z])       // should contain at least one lower case   (?=.*?[0-9])      // should contain at least one digit   (?=.*?[!@#\$&*~]) // should contain at least one Special character   .{8,}             // Must be at least 8 characters in length   $ 
^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$ 
^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})
str.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)
"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$" 
"^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$" 
  
==============================
4167 at  Tue Oct 12 2021 13:33:13 GMT+0100 (GMT+01:00)
==============================
