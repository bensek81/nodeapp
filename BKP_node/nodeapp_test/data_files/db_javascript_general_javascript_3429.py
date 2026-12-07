==============================
 json with multiple objects  
==============================
{     "cars": {         "Nissan": [             {"model":"Sentra", "doors":4},             {"model":"Maxima", "doors":4},             {"model":"Skyline", "doors":2}         ],         "Ford": [             {"model":"Taurus", "doors":4},             {"model":"Escort", "doors":4}         ]     } }
{     "cars": {         "Nissan": {             "Sentra": {"doors":4, "transmission":"automatic"},             "Maxima": {"doors":4, "transmission":"automatic"}         },         "Ford": {             "Taurus": {"doors":4, "transmission":"automatic"},             "Escort": {"doors":4, "transmission":"automatic"}         }     } }  data.cars['Nissan']['Sentra'].doors   // 4 data.cars['Nissan']['Maxima'].doors   // 4 data.cars['Nissan']['Maxima'].transmission   // automatic  for (var make in data.cars) {     for (var model in data.cars[make]) {         var doors = data.cars[make][model].doors;         alert(make + ', ' + model + ', ' + doors);     } }
data.cars['Nissan'][0].model   // Sentra data.cars['Nissan'][1].model   // Maxima data.cars['Nissan'][2].doors   // 2  for (var make in data.cars) {     for (var i = 0; i < data.cars[make].length; i++) {         var model = data.cars[make][i].model;         var doors = data.cars[make][i].doors;         alert(make + ', ' + model + ', ' + doors);     } }
  
==============================
3429 at  Tue Oct 12 2021 13:31:56 GMT+0100 (GMT+01:00)
==============================
