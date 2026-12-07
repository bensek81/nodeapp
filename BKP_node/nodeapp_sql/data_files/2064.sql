2064

Tue Oct 12 2021 10:57:05 GMT+0100 (GMT+01:00)

 mysql datetime

date("Y-m-d H:i:s") -- MySQL DATE Format: 'YYYY-MM-DD' -- MySQL DATETIME Format: 'YYYY-MM-DD hh:mm:ss'
SELECT
  NOW();
It returns current date
and time.DATE: YYYY - MM - DD format DATETIME: YYYY - MM - DD HH: MM: SS format TIMESTAMP: X s
from
  1970 format TIME: HH: MM: SS format
INSERT INTO
...VALUES ('YYYY-MM-DD HH:MM:SS');
CREATE TABLE people (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  birth_date DATE NOT NULL
);

