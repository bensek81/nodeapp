556

Thu Oct 14 2021 20:41:15 GMT+0100 (GMT+01:00)

 frameworks  nodejs  node js on ctrl c

process.on('SIGINT', function() {
    console.log("Caught interrupt signal");

    if (i_should_exit)
        process.exit();
});

