4583

Tue Oct 12 2021 11:01:23 GMT+0100 (GMT+01:00)

 update in sql

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  YourTable
SET
  Col1 = OtherTable.Col1,
  Col2 = OtherTable.Col2
FROM
  (
    SELECT
      ID,
      Col1,
      Col2
    FROM
      other_table
  ) AS OtherTable
WHERE
  OtherTable.ID = YourTable.ID
UPDATE
  table_name
SET
  column1 = value1,
  column2 = value2,
...WHERE condition
UPDATE
  table_name
SET
  column1 = value1,
  column2 = value2....,
  columnN = valueN
WHERE
  [ condition ];
Mit UPATE werden Datenwerte in der Datenbank aktualisiert.Nach Bed & uuml;
rfnis k & ouml;
nnen auch mehrere Datens & auml;
tze auf einmal ver & auml;
ndert werden.Mit
WHERE
  werden nur bestimmte Datens & auml;
tze zu aktualisiert.UPDATE suppliers
SET
  supplier_id = 50,
  supplier_name = 'Apple',
  city = 'Cupertino'
WHERE
  supplier_name = 'Google';
-- sql update using string format  String = "UPDATE yourtable SET yourcolumn = '" + yourvealueintext + "' WHERE column = " + item_to_compare_the_position_of_Your_Column;                                            -- or                                             String = "UPDATE yourtable SET yourcolumn = " + yourvalue_in_number + " WHERE column = " + item_to_compare_the_position_of_Your_Column;

