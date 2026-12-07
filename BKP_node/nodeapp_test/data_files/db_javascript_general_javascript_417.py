==============================
 anchor element onclick not working  
==============================
//Onclick event of anchor tag won't work if href is set. //Workaround: make href call a function that does onclick and then redirects page to link address //NOT GOOD: <a href="/info" onclick="doSomething();" >Link </a> //BETTER: <a href="javascript:onLinkClick();" >Link </a> function onLinkClick() {   doSomething();   window.location.href = "/info"; }
  
==============================
417 at  Tue Oct 12 2021 13:26:44 GMT+0100 (GMT+01:00)
==============================
