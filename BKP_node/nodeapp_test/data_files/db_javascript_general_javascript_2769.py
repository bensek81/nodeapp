==============================
 jest expect async function to throw error  
==============================
it('should test async errors', async () =>  {             await expect(failingAsyncTest())     .rejects     .toThrow('I should fail'); }); 
  
==============================
2769 at  Tue Oct 12 2021 13:30:50 GMT+0100 (GMT+01:00)
==============================
