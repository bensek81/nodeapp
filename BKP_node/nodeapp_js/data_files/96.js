96

Mon Oct 04 2021 19:24:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  Required a safe HTML, got a ResourceURL  ?

transform(url) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
}
use.bypassSecurityTrustHtml instead

