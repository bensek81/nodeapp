1115

Mon Oct 04 2021 19:26:10 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript median of array  ?

//#Source https://bit.ly/2neWfJ2  const median = arr => {   const mid = Math.floor(arr.length / 2),     nums = [...arr].sort((a, b) => a - b);   return arr.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2; }; console.log(median([5, 6, 50, 1, -5])); console.log(median([1, 2, 3, 4, 5]));

