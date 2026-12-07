1178

Mon Oct 04 2021 19:26:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript replace vowel  ?

function vowel2index(str) {
    return str.replace(/[aeiou]/ig, (m, i) => i + 1);
}

