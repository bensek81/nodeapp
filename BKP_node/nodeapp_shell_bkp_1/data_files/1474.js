1474

Mon Oct 04 2021 19:27:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  js split array in half  ?

const list = [1, 2, 3, 4, 5, 6]
const half = Math.ceil(list.length / 2);
const firstHalf = list.splice(0, half) const secondHalf = list.splice(-half)

