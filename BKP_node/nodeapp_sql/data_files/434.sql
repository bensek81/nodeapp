434

Tue Oct 12 2021 10:54:18 GMT+0100 (GMT+01:00)

 c# datetime to sql server datetime

DateTime myDateTime = DateTime.Now;
string sqlFormattedDate = myDateTime.ToString("yyyy-MM-dd HH:mm:ss.fff");
DateTime dt = SqlDateTime.MinValue.Value;

