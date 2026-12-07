4260

Tue Oct 12 2021 11:00:49 GMT+0100 (GMT+01:00)

 sql server substring

SELECT
  SUBSTRING('SQL Tutorial', 1, 3) AS ExtractString;
-- substr(string, start, [, length ]) SELECT substr('Hello World', 1, 3) ;      -- Hel SELECT substr('Hello World', 4, 5) ;      -- lo Wo SELECT substr('Hello World', 4);          -- lo World SELECT substr('Hello World', -3);         -- rld
SUBSTRING(string, start, length)
SELECT
  SUBSTRING(
    'SQLTutorial.org',
    POSITION('.' IN 'SQLTutorial.org')
  );
SELECT
  SUBSTR(first_name, 0, 3)
From
  employees;
SELECT
  SUBSTRING(
    'SQL Tutorial',
    4,
    (LENGTH('SQL Tutorial')) AS LastCharactersString;
/ / Result - > Tutorial

