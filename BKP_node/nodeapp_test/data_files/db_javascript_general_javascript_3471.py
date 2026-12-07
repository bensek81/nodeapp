==============================
 livewire progress indicators javascript  
==============================
window.addEventListener('livewire-upload-start', event => {   console.log('upload started'); }); window.addEventListener('livewire-upload-finished', event => {   console.log('upload finished'); }); window.addEventListener('livewire-upload-error', event => {   console.log('upload error'); }); window.addEventListener('livewire-upload-progress', event => {   console.log(`${event.detail.progress}%`); });
  
==============================
3471 at  Tue Oct 12 2021 13:32:02 GMT+0100 (GMT+01:00)
==============================
