==============================
 frameworks  nodejs  node js serve pdf file  
==============================
The problem with using PDF converter libraries available on NPM like pdfkit is that, you gonna have to recreate the page structures again in your html templates to get the desired output.

One of the best approach to rendering html and convert to pdf is by using Puppeteer on NodeJs. Puppeteer is a Node library which provides a high-level API to control Chrome or Chromium over the DevTools Protocol. It can be used to generate screenshots and PDFs of html pages in your case.app.use('/pdf', express.static(__dirname + '/pathToPDF'));
res.setHeader('Content-Type', 'application/pdf')res.setHeader('Content-Disposition', 'inline;filename=yolo.pdf')res.setHeader('Content-Type', 'application/pdf')
res.setHeader('Content-Disposition', 'inline;filename=yolo.pdf')app.use('/pdf', express.static(__dirname + '/pathToPDF'));  
==============================
578 at  Thu Oct 14 2021 20:41:27 GMT+0100 (GMT+01:00)
==============================
