==============================
 onclick add to clipboard  
==============================
//U need to have a button with the id the same as its name because it is going to be sent to the clipborad. /*Like this: */ <button onClick="SelfCopy(this.id)"  id="1">1</button> <button onClick="SelfCopy(this.id)"  id="2">2</button> <button onClick="SelfCopy(this.id)"  id="3">3</button>  function SelfCopy(copyText)   {       navigator.clipboard.writeText(copyText);       alert("You just copied this: (" + copyText + ").");   }
  
==============================
3790 at  Tue Oct 12 2021 13:32:35 GMT+0100 (GMT+01:00)
==============================
