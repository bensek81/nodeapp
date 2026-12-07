==============================
 puppeteer quick start  
==============================
const puppeteer = require('puppeteer');   (async () => {   const browser = await puppeteer.launch();   const page = await browser.newPage();   await page.goto('https://example.com');   await page.screenshot({path: 'example.png'});     await browser.close(); })();
  
==============================
3898 at  Tue Oct 12 2021 13:32:46 GMT+0100 (GMT+01:00)
==============================
