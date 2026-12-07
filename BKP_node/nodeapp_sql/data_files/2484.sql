2484

Tue Oct 12 2021 10:57:47 GMT+0100 (GMT+01:00)

 mysql union

SELECT
  supplier_id,
  supplier_name
FROM
  suppliers
WHERE
  supplier_id <= 500
UNION
SELECT
  company_id,
  company_name
FROM
  companies
WHERE
  company_name = 'Apple'
ORDER BY
  2;
Combines the results
from
  2
  or more
SELECT
  statements
  and returns only distinct
values
.Example: Returns the cities
from
  the events
  and subscribers tables.SELECT city
FROM
  events
UNION
SELECT
  city
from
  subscribers;
SELECT
  City
FROM
  Customers
UNION ALL
SELECT
  City
FROM
  Suppliers
ORDER BY
  City;
SELECT
  a.*
FROM
  (
    (
      SELECT
        id
      FROM
        mes_report_flow_card
    )
    UNION ALL
    (
      SELECT
        id
      FROM
        mes_report_part_work_order
    )
  ) AS alimit 0,
  10;

