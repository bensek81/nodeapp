1765

Mon Oct 04 2021 19:27:49 GMT+0100 (GMT+01:00)

  code-examples  javascript  react native 0.60.4 xiaomi crashes at open  ?

function float2int(value) {
    return value | 0;
}
float2int(3.75); //3 - always just truncates decimals    //other options  Math.floor( 3.75 );//3 - goes to floor , note (-3.75 = -4)  Math.ceil( 3.75 ); //4 - goes to ceiling, note (-3.75 = -3)  Math.round( 3.75 );//4

