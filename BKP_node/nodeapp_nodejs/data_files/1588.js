1588

Mon Oct 04 2021 19:27:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  mongoose find multiple and delete  ?

Model.deleteMany({
    expires: {
        $lte: Date.now()
    }
})

