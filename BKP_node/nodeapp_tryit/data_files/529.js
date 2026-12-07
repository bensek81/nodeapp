529

Mon Oct 04 2021 19:24:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  find array object value is already in use  ?

function add(name) {
    var id = arr.length + 1;
    if (arr.filter(item => item.username == name).length == 0) {
        arr.push({
            id: id,
            username: name
        });
    }
}

