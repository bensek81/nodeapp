==============================
 cheerio load  
==============================
const cheerio = require('cheerio'); const $ = cheerio.load('<h2 class="title">Hello world</h2>');  $('h2.title').text('Hello there!'); $('h2').addClass('welcome');  $.html(); //=> <html><head></head><body><h2 class="title welcome">Hello there!</h2></body></html> 
  
==============================
716 at  Tue Oct 12 2021 13:27:16 GMT+0100 (GMT+01:00)
==============================
