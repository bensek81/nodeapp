1036

Mon Oct 04 2021 19:25:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript generate random number based on date  ?

var NiceRandomNumber = Date.now() + Math.random();

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}
randomDate(new Date(2012, 0, 1), new Date())

