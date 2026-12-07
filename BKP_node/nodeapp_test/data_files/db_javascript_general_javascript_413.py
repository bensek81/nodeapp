==============================
 alpine js cdn  
==============================
<script src="https://cdn.jsdelivr.net/gh/alpinejs/alpine@v2.8.2/dist/alpine.min.js" defer></script>
<div x-data="{ open: false }">     <button @click="open = true">Open Dropdown</button>      <ul         x-show="open"         @click.away="open = false"     >         Dropdown Body     </ul> </div>
__code-examples__javascript__alpine_js_cdn__?
<script src="https://cdn.jsdelivr.net/gh/alpinejs/alpine@v2.8.2/dist/alpine.min.js" defer></script>
<div x-data="{ open: false }">     <button @click="open = true">Open Dropdown</button>      <ul         x-show="open"         @click.away="open = false"     >         Dropdown Body     </ul> </div>
  
==============================
413 at  Tue Oct 12 2021 13:26:44 GMT+0100 (GMT+01:00)
==============================
