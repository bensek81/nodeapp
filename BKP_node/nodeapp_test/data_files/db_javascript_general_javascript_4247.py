==============================
 remove the items in array which are present in another javascript  
==============================
var myArray = [   {name: 'deepak', place: 'bangalore'},    {name: 'chirag', place: 'bangalore'},    {name: 'alok', place: 'berhampur'},    {name: 'chandan', place: 'mumbai'} ]; var toRemove = [   {name: 'deepak', place: 'bangalore'},   {name: 'alok', place: 'berhampur'} ];    myArray = myArray.filter(ar => !toRemove.find(rm => (rm.name === ar.name && ar.place === rm.place) ))
  
==============================
4247 at  Tue Oct 12 2021 13:33:21 GMT+0100 (GMT+01:00)
==============================
