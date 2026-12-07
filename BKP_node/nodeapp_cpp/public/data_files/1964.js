1964

Tue Oct 12 2021 11:40:02 GMT+0000 (temps universel coordonné)

 excel vba delete worksheet if exists

For Each ws In Worksheets If ws.Name = "asdf"
Then Application.DisplayAlerts = False Sheets("asdf").Delete Application.DisplayAlerts = True End If Next Sheets.Add(After: = Sheets(Sheets.count)).Name = "asdf"

