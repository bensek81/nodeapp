2767

Tue Oct 12 2021 10:58:16 GMT+0100 (GMT+01:00)

 oracle extract year from current date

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

