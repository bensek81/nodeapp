3024

Tue Oct 12 2021 10:58:43 GMT+0100 (GMT+01:00)

 oracle update with

UPDATE
  T_NAME
SET
  PARAM_1 = 23,
  PARAM_2 = true
WHERE
  PARAM_7 = 'something'
UPDATE
  mytable t -- Update using WITH statement SET value3 = (     WITH comp AS (         SELECT id, value1         FROM mytable t         WHERE value2 > 10     )     SELECT c.value1     FROM comp c     WHERE c.id = t.id );
  {
UPDATE
  table - Name [ [ AS ] correlation - Name ]
SET
  column - Name = Value [,
  column - Name = Value } ] * [
WHERE
  clause ] |
UPDATE
  table - Name
SET
  column - Name = Value [,
  column - Name = Value ] *
WHERE
  CURRENT OF }

