396

Mon Oct 04 2021 19:24:40 GMT+0100 (GMT+01:00)

  code-examples  javascript  credit card mask js  ?

function maskify(cc) {
    return cc.replace(/.(?=.{4})/g, "#");
}

