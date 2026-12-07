==============================
 how to use another port in angular  
==============================
ng serve --port 4300
ng serve --port 4401     
"projects": {     "my-cool-project": {         ... rest of project config omitted         "architect": {             "serve": {                 "options": {                     "port": 1337                 }             }         }     } } 
  
==============================
1863 at  Tue Oct 12 2021 13:29:16 GMT+0100 (GMT+01:00)
==============================
