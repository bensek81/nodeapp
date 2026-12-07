1920

Tue Oct 12 2021 10:56:50 GMT+0100 (GMT+01:00)

 mysql add text to existing field

UPDATE
  categories
SET
  code = CONCAT(code, '_standard')
WHERE
  id = 1;

