==============================
 frameworks  nodejs  nodejs catch uncaught exception  
==============================
process
	.on('uncaughtException', (err) => console.error(err, 'Uncaught Exception'))
	.on('unhandledRejection', (reason, promise) =>
		console.error(reason, 'Unhandled Rejection at', promise)
	);  
==============================
699 at  Thu Oct 14 2021 20:41:42 GMT+0100 (GMT+01:00)
==============================
