3190

Tue Oct 12 2021 10:58:59 GMT+0100 (GMT+01:00)

 postgres regex remove special characters

UPDATE
  ex_cat_fda
SET
  name = regexp_replace(name, '[^a-zA-Z0-9]+', '', 'g');

