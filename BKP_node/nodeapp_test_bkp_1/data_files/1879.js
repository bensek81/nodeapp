1879

Mon Oct 04 2021 19:28:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  replace backward slash in javascript  ?

const data = {
        "\id\": "\
        23232\ ", "\
        pass\ ": "\
        1434\ " }; console.log(data); const b = JSON.stringify(data); str = b.replace(/\/g, '); console.log(str);

