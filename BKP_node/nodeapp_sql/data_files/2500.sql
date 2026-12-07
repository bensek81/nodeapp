2500

Tue Oct 12 2021 10:57:49 GMT+0100 (GMT+01:00)

 mysql update where not in list

# filter in MySQL:
WHERE
  id_field not in ('817', '803', '495')
UPDATE
  table
SET
  available = 1
WHERE
  available = 0
  AND id NOT IN (id1, id2, id3,...);

