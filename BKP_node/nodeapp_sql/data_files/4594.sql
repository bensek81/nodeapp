4594

Tue Oct 12 2021 11:01:24 GMT+0100 (GMT+01:00)

 update sql

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
# SQL Server
UPDATE
  Sales_Import
SET
  Sales_Import.AccountNumber = RAN.AccountNumber
FROM
  Sales_Import SI
  INNER JOIN RetrieveAccountNumber RAN ON SI.LeadID = RAN.LeadID;
# MySQL & MariaDB
UPDATE
  Sales_Import SI,
  RetrieveAccountNumber RAN
SET
  SI.AccountNumber = RAN.AccountNumber
WHERE
  SI.LeadID = RAN.LeadID;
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
  table
SET
  nom_colonne_1 = 'nouvelle valeur'
WHERE
  condition -- sql update using string format  String = "UPDATE yourtable SET yourcolumn = '" + yourvealueintext + "' WHERE column = " + item_to_compare_the_position_of_Your_Column;                                            -- or                                             String = "UPDATE yourtable SET yourcolumn = " + yourvalue_in_number + " WHERE column = " + item_to_compare_the_position_of_Your_Column;

