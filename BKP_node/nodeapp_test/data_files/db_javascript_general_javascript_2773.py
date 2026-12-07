==============================
 jest test tothrow on an async function  
==============================
it('should test async errors', async () =>  {             await expect(failingAsyncTest())     .rejects     .toThrow('I should fail'); }); 
  
==============================
2773 at  Tue Oct 12 2021 13:30:50 GMT+0100 (GMT+01:00)
==============================
