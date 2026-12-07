==============================
 property 'name' does not exist on type 'eventtarget' react  
==============================
// If you have to use event.target itself, you would have to cast the object:  const { name } = event.target as HTMLButtonElement;
(e.target as HTMLButtonElement).value
  
==============================
3894 at  Tue Oct 12 2021 13:32:45 GMT+0100 (GMT+01:00)
==============================
