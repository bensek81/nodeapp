==============================
 angular pipe first letter uppercase  
==============================
{{ value_expression | titlecase }}
transform(value:string): string {   let first = value.substr(0,1).toUpperCase();   return first + value.substr(1);  }   
  
==============================
468 at  Tue Oct 12 2021 13:26:49 GMT+0100 (GMT+01:00)
==============================
