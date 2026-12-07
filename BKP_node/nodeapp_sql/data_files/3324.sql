3324

Tue Oct 12 2021 10:59:14 GMT+0100 (GMT+01:00)

 postgresql substring

SELECT
  substring(
    'w3resource'
    from
      4 for 5
  );
SELECT
  employee_id,
  first_name,
  substring(first_name, 1, 4)
FROM
  employees;

