768

Mon Oct 04 2021 19:25:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to get value and key in a for of loop in js  ?

const test = {
    a: 1,
    b: 2,
    c: 3
};
for (const [key, value] of Object.entries(test)) {
    console.log(key, value);
}

