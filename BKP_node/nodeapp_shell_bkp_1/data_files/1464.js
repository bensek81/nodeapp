1464

Mon Oct 04 2021 19:27:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  js remove falsey values from array  ?

const a = [3, , null, false, undefined, 1]; // Remove falsey a.filter(Boolean);   // Remove specific (undefined) a.filter(e => e !== undefined);

