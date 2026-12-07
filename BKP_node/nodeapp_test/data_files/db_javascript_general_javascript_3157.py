==============================
 js copy 2d array  
==============================
let matrix = [   [0,0,0,0,0],   [0,0,0,0,0],   [0,0,0,0,0],   [0,0,0,0,0], ] // copies just values, not references! function getCopyOfMatrix(mat) {   return mat.map(row => row.map(col => col)) }  let copyOfMatrix = getCopyOfMatrix(matrix); 
let matrix = [   [0,0,0,0,0],   [0,0,0,0,0],   [0,0,0,0,0],   [0,0,0,0,0], ] // copies just values, not references! function getCopyOfMatrix(mat) {   return JSON.parse(JSON.stringify(mat)) }  let copyOfMatrix = getCopyOfMatrix(matrix); 
  
==============================
3157 at  Tue Oct 12 2021 13:31:29 GMT+0100 (GMT+01:00)
==============================
