1213

Mon Oct 04 2021 19:26:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript string search case insensitive  ?

function stringContainsCaseInsensitive(search, subject) {
    return subject.toLowerCase().indexOf(search.toLowerCase()) !== -1;
}
stringContainsCaseInsensitive("red", "We painted the room red."); //true

