==============================
express  share link in express js  
==============================
app.get('/download', function(req, res, next) {
  // Get the download sid
  var downloadSid = req.query.sid;

  // Get the download file path
  getDownloadFilePath(downloadSid, function(err, path) {
    if (err) return res.end('Error');

    // Read and send the file here...

    // Finally, delete the download session to invalidate the link
    deleteDownload(downloadSid, function(err) {
      // ...
    });
  });
});  
==============================
262 at  Fri Oct 22 2021 12:16:21 GMT+0100 (GMT+01:00)
==============================
