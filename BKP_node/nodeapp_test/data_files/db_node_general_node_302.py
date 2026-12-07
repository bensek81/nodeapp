==============================
 frameworks  nodejs  how to render a new page in node js through express  
==============================
app.get('/renderHTML', (req, res) => {
    res.sendFile('FileName.html', {
        root: path.join(__dirname, './') // <= you might have to write '/foldername/
    })
})  
==============================
302 at  Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)
==============================
