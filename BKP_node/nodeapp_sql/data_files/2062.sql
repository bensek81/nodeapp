2062

Tue Oct 12 2021 10:57:05 GMT+0100 (GMT+01:00)

 mysql date to string

DATE_FORMAT(date, format) -- E.g. SELECT DATE_FORMAT(dateField, '%m/%d/%Y') FROM TableName; -- See https://www.mysqltutorial.org/mysql-date_format/ for available formats
-- Convert the current date to YYYYMM format   SELECT DATE_FORMAT(NOW(), '%Y%m');   # 201302

