==============================
 frameworks  nodejs  how to make pages from list in nodejs  
==============================
function paginate(array, page_size, page_number) {
  // human-readable page numbers usually start with 1, so we reduce 1 in the first argument
  return array.slice((page_number - 1) * page_size, page_number * page_size);
}

console.log(paginate([1, 2, 3, 4, 5, 6], 2, 2));
console.log(paginate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 4, 1));  
==============================
289 at  Thu Oct 14 2021 20:40:32 GMT+0100 (GMT+01:00)
==============================
