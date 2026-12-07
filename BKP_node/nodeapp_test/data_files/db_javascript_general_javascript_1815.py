==============================
 how to reset auto numeric js for input  
==============================
                $this.closest('form').on('reset.autoNumeric', function () {                     holder = getHolder($this);                     if (holder) {                         $this.autoNumeric('wipe');                         var reSet = function() {                             $this.autoNumeric('set', $this.val());                         };                         setTimeout(reSet, 100);                     }                 }); 
  
==============================
1815 at  Tue Oct 12 2021 13:29:11 GMT+0100 (GMT+01:00)
==============================
