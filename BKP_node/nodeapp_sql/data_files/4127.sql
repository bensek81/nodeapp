4127

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select from multiple tables without join

SELECT
  TableA.*,
  TableB.*,
  TableC.*,
  TableD.*
FROM
  TableA
  JOIN TableB ON TableB.aID = TableA.aID
  JOIN TableC ON TableC.cID = TableB.cID
  JOIN TableD ON TableD.dID = TableA.dID
WHERE
  DATE(TableC.date) = date(now()) -- UNION: distinct values (slower) SELECT emp_name AS name from employees UNION        SELECT cust_name AS name from customers;  -- UNION ALL: keeps duplicates (faster) SELECT emp_name AS name from employees UNION ALL       SELECT cust_name AS name from customers;
SELECT
  Books_Namn,
  Author_Namn,
  Author_Age,
  Store_Namn
FROM
  books
  JOIN Author ON Author_Id = Author_Author_Id
  JOIN Books_has_Store ON Books_Books_Id = Books_Id
  JOIN Store ON Store_Id = Store_Store_Id;

