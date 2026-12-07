2521

Tue Oct 12 2021 10:57:51 GMT+0100 (GMT+01:00)

 mysql view from multiple tables

CREATE VIEW V AS (
  SELECT
    i.country,
    i.year,
    p.pop,
    f.food,
    i.income
  FROM
    INCOME i
    LEFT JOIN POP p ON i.country = p.country
    LEFT JOIN Food f ON i.country = f.country
  WHERE
    i.year = p.year
    AND i.year = f.year
);

