==============================
 sort json object by key value javascript  
==============================
 var json = [{     "name": "user1",     "id": 3 }, {     "name": "user2",     "id": 6 }, {     "name": "user3",     "id": 1 }];  // Asc. order json.sort(function(a, b){     return a.id - b.id; });  // desc order json.sort(function(a, b){     return b.id - a.id; });
  
==============================
4447 at  Tue Oct 12 2021 13:33:41 GMT+0100 (GMT+01:00)
==============================
