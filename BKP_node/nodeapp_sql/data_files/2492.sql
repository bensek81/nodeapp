2492

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update from select

UPDATE
  t1
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
FROM
  MY_TABLE AS t1
  INNER JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.ID
WHERE
  t1.COL3 = 'OK';
UPDATE
  products_description pd
  INNER JOIN products_description pd2 ON (
    pd.products_id = pd2.products_id
    AND pd2.language_id = 1
    AND pd.language_id <> 1
  )
SET
  pd.products_seo = pd2.products_seo;
UPDATE
  table_name
SET
  field1 = 'value 1',
  field2 = 'value 2'
WHERE
  field3 = 'value 3'
UPDATE
  tableName
SET
  columnName = yourValue;
# to
update
  multiple columns:
UPDATE
  tableName
SET
  column1 = value1,
  column2 = value2;
#
and so on
UPDATE
  tableName
SET
  anAttribute = 'Something'
WHERE
  anOtherAttribute = 'SomethingElse' / / All 'SomethingElse'
values
  will become 'Something'
UPDATE
  name_table
SET
  param = 'VALUE';

