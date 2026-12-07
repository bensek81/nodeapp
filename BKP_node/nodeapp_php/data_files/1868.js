1868

Mon Oct 04 2021 19:28:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  remove property mongodb  ?

db.myCollection.update({}, {
    $unset: {
        fieldToRemove: 1
    }
}, {
    multi: true
});

