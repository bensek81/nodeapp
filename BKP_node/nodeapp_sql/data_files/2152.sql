2152

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql function ro creat a table

DELIMITER $ $ CREATE PROCEDURE GetCustomerLevel(IN customerNo INT, OUT customerLevel VARCHAR(20)) BEGIN DECLARE credit DEC(10, 2) DEFAULT 0;
-- get credit limit of a customer     SELECT  		creditLimit  	INTO credit     FROM customers     WHERE  		customerNumber = customerNo;          -- call the function      SET customerLevel = CustomerLevel(credit); END$$  DELIMITER ;Code language: SQL (Structured Query Language) (sql)

