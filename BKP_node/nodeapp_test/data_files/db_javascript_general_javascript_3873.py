==============================
 postman test for true  
==============================
pm.test("Cookie JSESSIONID is present", () => {   pm.expect(pm.cookies.has('JSESSIONID')).to.be.true; });
  
==============================
3873 at  Tue Oct 12 2021 13:32:44 GMT+0100 (GMT+01:00)
==============================
