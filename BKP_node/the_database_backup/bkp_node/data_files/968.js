968

Mon Oct 04 2021 19:25:46 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript check if two date are ugual  ?

const isSameDate = (dateA, dateB) => {
    return dateA.toISOString() === dateB.toISOString();
};
const r = isSameDate(new Date(2010, 10, 20), new Date(2010, 10, 20));
console.log(r); //> true

