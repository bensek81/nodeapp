112

Tue Oct 12 2021 10:12:13 GMT+0000 (temps universel coordonné)

 Download a file from external server using PHP - Move one project to another server

< ? php // It will copy one server file to another server and beleive me,  // it would jist take 1 second for 100MB file.  // May be for 1GB = 10 seconds highest.  // It's very useful to move cPanel file to another cPanel server    // Create a file download.php in current server. file_put_contents("download.zip", fopen("file_url", 'r'));  // Example would be file_put_contents("download.zip", fopen("https://another.com/project.zip", 'r')); // https://another.com/project.zip is the file stored in another server with read access  // Then Just browse the file from current server, where needs to be added // https://current.com/download.php  // And Boooooooooooom !!!! Go to current server and check copy of the // Previous server file has been added in this server.  ?>

