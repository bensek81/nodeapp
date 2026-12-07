20

Mon Oct 04 2021 19:23:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  Clear Cell Value In Google Sheet By App Scripts  ?

var sheet = ss.getSheetByName("Questionário DQSA");
var range = sheet.getRange("F1");
range.deleteCells(SpreadsheetApp.Dimension.COLUMNS); //F2 becomes the new F1

