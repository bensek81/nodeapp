3519

Tue Oct 12 2021 10:59:33 GMT+0100 (GMT+01:00)

 run postgresql dump to csv

\ copy (
  SELECT
    *
  FROM
    persons
) to 'C:\tmp\persons_client.csv' with csv

