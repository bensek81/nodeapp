==============================
 Clear Cell Value In Google Sheet By App Scripts  
==============================
var sheet = ss.getSheetByName("Question&aacute;rio DQSA");     var range = sheet.getRange("F1");   range.deleteCells(SpreadsheetApp.Dimension.COLUMNS);//F2 becomes the new F1 
  
==============================
61 at  Tue Oct 12 2021 13:26:06 GMT+0100 (GMT+01:00)
==============================
