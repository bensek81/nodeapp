==============================
 puppeteer get value of div  
==============================
await page.waitForSelector('your selector') let element = await page.$('your selector') let value = await page.evaluate(el => el.textContent, element) 
  
==============================
3897 at  Tue Oct 12 2021 13:32:46 GMT+0100 (GMT+01:00)
==============================
