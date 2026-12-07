==============================
 jest test array of objects  
==============================
const users = [{id: 1, name: 'Hugo'}, {id: 2, name: 'Francesco'}];  test('we should have ids 1 and 2', () => {   expect(users).toEqual(     expect.arrayContaining([       expect.objectContaining({id: 1}),       expect.objectContaining({id: 2})     ])   ); });
const fruits = ['apple', 'cat'];  test('should have array of string', () => {   expect(fruits).toEqual(     expect.arrayContaining([expect.any(String)])   ); });
  
==============================
2772 at  Tue Oct 12 2021 13:30:50 GMT+0100 (GMT+01:00)
==============================
