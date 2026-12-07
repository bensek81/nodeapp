==============================
 frameworks  nodejs  nodejs sharp change image to multiple sizes  
==============================
// Sharp and FS module needed.
;(async function(){
	let imgBuffer = await sharp("./myimage.jpg").toBuffer()
    let thumbnail = await sharp(imgBuffer).resize(100, 100).toBuffer()
    let image = await sharp(imgBuffer).resize(1600, 900).toBuffer()
    fs.writeFile("./thumbnail.jpg", thumbnail, err => {
    	if(err) console.log(err)
    })
    fs.writeFile("./image.jpg", thumbnail, err => {
      if(err) console.log(err)
    })
})  
==============================
820 at  Thu Oct 14 2021 20:41:55 GMT+0100 (GMT+01:00)
==============================
