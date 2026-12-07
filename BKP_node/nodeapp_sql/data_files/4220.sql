4220

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server joins

/*General Formula For Joins*/
SELECT
  Column_List
FROM
  Left_Table_Name JOIN_TYPES Right_Table_Name ON Join_Condition
  /*INNER JOIN - Matching Rows + Non Matching Rows are Eliminated   LEFT JOIN - Matching Rows + Non Matching Rows from the Left table   RIGHT JOIN - Matching Rows + Non Matching Rows from the Right table   FULL JOIN - Matching Rows + Non Matching Rows from the Both  tables   CROSS JOIN - Return cartesian product of the tables involved in the Join   SELF JOIN - Return each table row is combined with itself and with every other table row.   The SELF JOIN can be thought of as a JOIN of two copies of the same tables.*/
  /*Cross Join*/
SELECT
  Column_List
FROM
  Left_Table_Name
  CROSS JOIN Right_Table_Name
SELECT
  Orders.OrderID,
  Customers.CustomerName,
  Orders.OrderDate
FROM
  Orders
  INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;
INNER JOIN: is used
when retrieving data
from
  multiple tables
  and will return only matching data.LEFT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return left table
  and any matching right table records.RIGHT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return right table
  and any matching left table records
  FULL OUTER JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.INNER
  JOIN:
SELECT
  select_list
From
  TableA A
  Inner Join TableB B On A.Key = B.Key
  LEFT OUTER JOIN:
SELECT
  select_list
From
  TableA A
  Left Join TableB B On A.Key = B.Key (
    where
      b.key is null
  ) / / For delete matching data RIGTH OUTER
  JOIN:
SELECT
  select_list
From
  TableA A
  Right Join TableB B On A.Key = B.Key
  FULL JOIN:
SELECT
  select_list
From
  TableA A
  FULL OUTER Join TableB B On A.Key = B.Key CREATE PROCEDURE SP_Purechase_Selecte AS
SELECT
  p.P_Id,
  p.p_name,
  p.alias_name,
  p.alias_code,
  p.p_name_inlocal_language,
  p.barcode,
  p.buy_price,
  p.sell_price_tak,
  p.sell_price_ko,
  p.qty,
  typeQty.qty_type,
  b.brand_name,
  CA.cat_name,
  SN.sn_name,
  P.P_Description,
  p.Barwari_Krin
FROM
  tbl_Purchase p
  INNER JOIN tbl_Qty_Type typeQty ON P.qty_type_id = typeQty.id
  INNER JOIN tbl_Brand b ON p.brand_id = b.brand_id
  INNER JOIN tbl_Catigory CA ON P.cat_id = CA.cat_id
  INNER JOIN tbl_Sceintific_Name SN ON p.sn_id = SN.sn_id
  INNER JOIN tbl_Product_Creation
GROUP BY
  P.P_Id,
  CA.Cat_Name,
  P.P_Name,
  SN.Sn_Name,
  P.sellPrice,
  P.buyPrice,
  P.Barcode,
  P.Qty,
  P.P_Description,
  p.Barwari_Krin RETURN

