1558

Mon Oct 04 2021 19:27:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  mask a credit card javascript mdn  ?

function maskify(cc) {
    return cc.replace(/.(?=.{4})/g, "#");
}

