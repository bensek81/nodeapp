==============================
 Required a safe HTML, got a ResourceURL  
==============================
  transform(url) {     return this.sanitizer.bypassSecurityTrustResourceUrl(url);   }
use .bypassSecurityTrustHtml instead
  
==============================
246 at  Tue Oct 12 2021 13:26:26 GMT+0100 (GMT+01:00)
==============================
