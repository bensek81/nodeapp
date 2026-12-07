4289

Tue Oct 12 2021 11:00:51 GMT+0100 (GMT+01:00)

 sql string function update replace

UPDATE
  employees
SET
  phone_number = REPLACE(phone_number, '.', '-');
Code language: SQL (Structured Query Language) (sql)

