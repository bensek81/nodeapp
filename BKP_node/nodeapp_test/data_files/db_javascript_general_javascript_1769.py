==============================
 how to open a new tab in react  
==============================
<td onClick={()=> window.open("someLink", "_blank")}>text</td>
//More Secure Solution. For JS only.  const openInNewTab = (url) => {   const newWindow = window.open(url, '_blank', 'noopener,noreferrer')   if (newWindow) newWindow.opener = null }  //Then add to your onClick onClick={() => openInNewTab('https://stackoverflow.com')}
<td onClick={()=> window.open("someLink", "_blank")}>text</td> 
  
==============================
1769 at  Tue Oct 12 2021 13:29:07 GMT+0100 (GMT+01:00)
==============================
