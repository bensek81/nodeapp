1681

Mon Oct 04 2021 19:27:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  onclick add to clipboard  ?

//U need to have a button with the id the same as its name because it is going to be sent to the clipborad. /*Like this: */ <button onClick="SelfCopy(this.id)"  id="1">1</button> <button onClick="SelfCopy(this.id)"  id="2">2</button> <button onClick="SelfCopy(this.id)"  id="3">3</button>  function SelfCopy(copyText)   {       navigator.clipboard.writeText(copyText);       alert("You just copied this: (" + copyText + ").");   }

