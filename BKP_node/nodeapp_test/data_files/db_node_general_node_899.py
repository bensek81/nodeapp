==============================
 frameworks  nodejs  render XML in node  
==============================
app.get('/sitemap.xml', function (req, res) {
  fs.readFile("./path/to/sitemap.xml", "utf-8", (err, data) => {
    if (err) {
      console.error(err);
      return
    }
    console.log(data);
    res.end(data) // Send Data
  });
});  
==============================
899 at  Thu Oct 14 2021 20:42:05 GMT+0100 (GMT+01:00)
==============================
