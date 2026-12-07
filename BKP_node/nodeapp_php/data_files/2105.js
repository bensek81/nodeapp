2105

Mon Oct 04 2021 19:28:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  word count algorithm javascript  ?

function getWordCount() {
    let map = {};
    for (let i = 0; i < array.length; i++) {
        let item = array[i];
        map[item] = (map[item] + 1) || 1;
    }
    return map;
}
getWordCount(array); // { apple: 3, orange: 2 }

