1215

Tue Oct 12 2021 10:55:38 GMT+0100 (GMT+01:00)

 how to assign date field for table in mysql

DATE_FORMAT(date, format) -- E.g. SELECT DATE_FORMAT(dateField, '%m/%d/%Y') FROM TableName; -- See https://www.mysqltutorial.org/mysql-date_format/ for available formats
CREATE TABLE people (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  birth_date DATE NOT NULL
);

