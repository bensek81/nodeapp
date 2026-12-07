==============================
 nativeelement angular add class  
==============================
constructor(public elementRef: ElementRef, private renderer: Renderer) {         this.renderer.setElementClass(this.elementRef, 'class');    // or               this.elementRef.nativeElement.classList.add('class');  }
  
==============================
3616 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
