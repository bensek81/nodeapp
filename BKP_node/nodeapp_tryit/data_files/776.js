776

Mon Oct 04 2021 19:25:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to insert data in array via for loop js  ?

function add(new_element) {
    let arr = [1, 2, 3, 4, 5];
    for (let i = 0; i < arr.length; i++) {
        arr.push(new_element);
    }
    return arr;
}
console.log(add("a"));

