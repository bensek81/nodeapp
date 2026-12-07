==============================
 typescript filter array of null  
==============================
function notEmpty<TValue>(value: TValue | null | undefined): value is TValue {     return value !== null && value !== undefined; }  const array: (string | null)[] = ['foo', 'bar', null, 'zoo', null]; const filteredArray: string[] = array.filter(notEmpty);
  
==============================
4580 at  Tue Oct 12 2021 13:33:54 GMT+0100 (GMT+01:00)
==============================
