1119

Mon Oct 04 2021 19:26:10 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript multiply arguments  ?

const mul = (...args) => args.reduce((a, b) => a * b); // Example mul(1, 2, 3, 4);    // 24
function sum(...numbers) {
    return numbers.reduce((accumulator, current) => {
        return accumulator += current;
    });
};
sum(1, 2) // 3 sum(1,2,3,4,5) // 15

