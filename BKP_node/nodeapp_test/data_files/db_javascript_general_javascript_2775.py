==============================
 jest wait for x seconds  
==============================
jest.setTimeout(30000);  test('some test title', async () => {   const foo = true;   await new Promise((r) => setTimeout(r, 2000));   expect(foo).toBeDefined(); }); 
  
==============================
2775 at  Tue Oct 12 2021 13:30:50 GMT+0100 (GMT+01:00)
==============================
