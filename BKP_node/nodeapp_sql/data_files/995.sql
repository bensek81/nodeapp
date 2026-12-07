995

Tue Oct 12 2021 10:55:15 GMT+0100 (GMT+01:00)

 extract year from date sql

SELECT
  extract(
    YEAR
    FROM
      sysdate
  )
FROM
  dual;
/ / number
SELECT
  to_char(sysdate, 'YYYY')
FROM
  dual;
/ / varchar
SELECT
  EXTRACT(
    YEAR
    FROM
      CURRENT_DATE
  )

