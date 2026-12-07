555

Tue Oct 12 2021 10:54:30 GMT+0100 (GMT+01:00)

 concatenation in sql

SELECT
  CONCAT('SQL', ' ', 'is', ' ', 'fun!');
SELECT
  CONCAT('Code with', 'bulbul') AS Result;
We use "||" to concatenation in Sql example:
WHERE
  LOWER(FIRST_NAME | | LAST_NAME) LIKE '%d%';
Um zwei oder mehr Zeichenfolgen miteinander zu verbinden,
verwendet man die Funktion CONCAT.Diese Funktion nimmt zwei bis maximal 255 Eingabezeichenfolgen und verbindet sie zu einer.SELECT CONCAT (String1, String2);
select
  Convert(nvarchar(50), ID) + '-' + Convert(nvarchar(50), Year) as ID_Year
from
  tablename

