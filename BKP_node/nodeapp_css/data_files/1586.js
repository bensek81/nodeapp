1586

Mon Oct 04 2021 19:27:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  mongodb check for array not empty query  ?

collection.find({
    arrayElementName: {
        $exists: true,
        $not: {
            $size: 0
        }
    }
})

