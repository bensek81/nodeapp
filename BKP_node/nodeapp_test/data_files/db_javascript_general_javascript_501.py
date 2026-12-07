==============================
 array reduce and count based on proeperty js  
==============================
const array = [   {id: 12, name: 'toto'},   {id: 12, name: 'toto'},   {id: 42, name: 'tutu'},   {id: 12, name: 'toto'}, ];  const id = 12; const count = array.filter((obj) => obj.id === id).length;  console.log(count);
  
==============================
501 at  Tue Oct 12 2021 13:26:53 GMT+0100 (GMT+01:00)
==============================
