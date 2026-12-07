==============================
 javascript window resize event  
==============================
//listen for window resize event  window.addEventListener('resize', function(event){      var newWidth = window.innerWidth;      var newHeight = window.innerHeight;   });
// Cross-browser solution (IE support) var resizeEvent = window.document.createEvent('UIEvents');  resizeEvent.initUIEvent('resize', true, false, window, 0);  window.dispatchEvent(resizeEvent);
window.resizeTo(width, height);
window.resize = event => {   // Code here };
function resizedw(){     // Haven't resized in 100ms! }  var doit; window.onresize = function(){   clearTimeout(doit);   doit = setTimeout(resizedw, 100); }; 
resizeObservable$: Observable<Event> resizeSubscription$: Subscription  ngOnInit() {     this.resizeObservable$ = fromEvent(window, 'resize')     this.resizeSubscription$ = this.resizeObservable$.subscribe( evt => {       console.log('event: ', evt)     }) }
  
==============================
2746 at  Tue Oct 12 2021 13:30:47 GMT+0100 (GMT+01:00)
==============================
