==============================
 Hide elements until Alpine Js loads  
==============================
//Add `x-cloak` to any element you wish to hide while alpine loads // It'll be removed when Alpine is loaded <div class="step2" x-show="condition" x-cloak >... // Also add the following to your css [x-cloak] {     display: none !important; } 
  
==============================
230 at  Mon Oct 11 2021 12:22:20 GMT+0100 (GMT+01:00)
==============================
