1685

Tue Oct 12 2021 10:56:27 GMT+0100 (GMT+01:00)

 instantiate a map with soql

Map < ID,
Contact > m = new Map < ID,
Contact > (
  [
  SELECT
    Id,
    LastName
  FROM
    Contact ]
);

