==============================
express  how to render a new page in node js through express  
==============================
app.get('/renderHTML', (req, res) => {
    res.sendFile('FileName.html', {
        root: path.join(__dirname, './') // <= you might have to write '/foldername/
    })
})  
==============================
202 at  Fri Oct 22 2021 12:16:14 GMT+0100 (GMT+01:00)
==============================
