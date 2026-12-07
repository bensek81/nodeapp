==============================
 jspdf text align center  
==============================
const doc = new jsPDF(); doc.text(100, 20, 'Hello World', 'center'); // Default is 'left', so either use 'center' or 'right' // You will need to use an increased left-offset // Documentation says you need to add an argument for the text angle before the alignment, but it works regardless
  
==============================
3432 at  Tue Oct 12 2021 13:31:56 GMT+0100 (GMT+01:00)
==============================
