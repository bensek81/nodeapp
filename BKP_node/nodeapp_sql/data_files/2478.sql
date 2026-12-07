2478

Tue Oct 12 2021 10:57:47 GMT+0100 (GMT+01:00)

 mysql trim

SELECT
  TRIM(' trim ');
SELECT
  TRIM(
    '='
    FROM
      '=FRESH COOKIES!='
  ) AS Trimmed;
SELECT
  TRIM(
    '='
    FROM
      '====FRESH COOKIES!===='
  ) AS Trimmed;

