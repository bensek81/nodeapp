==============================
 compare and filter two array of object  
==============================
array1 = [{path: "hello"}, {path: "world"}]; array2 = [{path: "hello"}, {path: "hahah", text: "dsdsds"}];  //comparing array1 and array2 and returning unmatced from array1  Object.keys(array1)   .filter((val, index) => array1[index].path !== array2[index].path)   .map((val, index) => array1[index]);  // output //[{"path": "world"}]
  
==============================
780 at  Tue Oct 12 2021 13:27:22 GMT+0100 (GMT+01:00)
==============================
