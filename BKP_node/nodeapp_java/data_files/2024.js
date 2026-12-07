2024

Mon Oct 04 2021 19:28:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  unsafe value used in a resource URL context  ?

transform(url) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
}

