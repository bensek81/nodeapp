==============================
 save object as file dev tools  
==============================
function saveDataAsFile(data, filename = "browser-scrapped.json") {     if (!data) { console.error('Console.save: No data'); return; }      if (typeof data === "object") { data = JSON.stringify(data, undefined, 4); }      var blob = new Blob([data], {type: 'text/json'}),     e = document.createEvent('MouseEvents'),     a = document.createElement('a');      a.download = filename;     a.href = window.URL.createObjectURL(blob);     a.dataset.downloadurl = ['text/json', a.download, a.href].join(':');     e.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);     a.dispatchEvent(e); }       // Example: Extracts some data from page and save it as a file on the hard drive function scrappePage() {     const currentURL = window.location.href;     const dataToSave = { url: currentURL };        dataToSave.links = Array.from(document.querySelectorAll(".mfr-part-num a")).map(item => item.href);      return dataToSave; } var scrappePageAndDownload = () => saveDataAsFile(scrappePage()); scrappePageAndDownload(); 
  
==============================
4306 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
