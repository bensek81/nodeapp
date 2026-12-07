==============================
 getting data from firestore using async await  
==============================
const logCities = async () => {   let citiesRef = db.collection('cities');   let allCities = await citiesRef.get();   for(const doc of allCities.docs){     console.log(doc.id, '=>', doc.data());   } } 
  
==============================
1448 at  Tue Oct 12 2021 13:28:35 GMT+0100 (GMT+01:00)
==============================
