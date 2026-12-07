1839

Mon Oct 04 2021 19:27:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  regex pattern for mobile number  ?

^ [+] * [(] {
    0,
    1
} [0 - 9] {
    1,
    4
} [)] {
    0,
    1
} [-s. / 0 - 9] * $
    /
    ^ (+d {
        1,
        3
    } [-] ? ) ? d {
        10
    }
$ /
    ^
    (+d {
            1,
            2
        }
        s) ? ( ? d {
        3
    }) ? [s. - ] d {
        3
    } [s. - ] d {
        4
    }
$
    ^
    [6 - 9] d {
        9
    }
$

