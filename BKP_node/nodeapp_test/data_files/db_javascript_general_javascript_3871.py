==============================
 postman check for null or undefined  
==============================
pm.test("To Check if Value is Null", function() { var jsonData = pm.response.json(); pm.expect(jsonData.<yourfield>).not.eq(undefined); )};
  
==============================
3871 at  Tue Oct 12 2021 13:32:43 GMT+0100 (GMT+01:00)
==============================
