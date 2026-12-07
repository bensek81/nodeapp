1815

Mon Oct 04 2021 19:27:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  recursion countdown javascript  ?

function countdown(n) {
    if (n < 1) {
        return [];
    } else {
        const arr = countdown(n - 1);
        arr.unshift(n);
        return arr;
    }
}
console.log(countdown(5)); // [5, 4, 3, 2, 1]
const PrintAllChildren = tree => {
        if (tree.children.length === 0) { //see if root (or recursive      return;                           iteration) node has children  }  tree.children.forEach(child => {     console.log(child.name);    printAllChildren(child); // execute the function on each child  });                            };
            const recursiveRangeSum = (num, total = 0) => {
                if (num <= 0) {
                    return total;
                }
                return recursiveRangeSum(num - 1, total + num);
            };

