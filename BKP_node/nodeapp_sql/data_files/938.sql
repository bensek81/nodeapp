938

Tue Oct 12 2021 10:55:09 GMT+0100 (GMT+01:00)

 drop stored procedure mysql

DROP PROCEDURE [ IF EXISTS ] stored_procedure_name;
mysql > DELIMITER / /;
mysql > Create Procedure Delete_studentinfo (IN p_id INT) - > BEGIN - >
DELETE FROM
  student_info - >
WHERE
  ID = p_id;
- >
END / / Query OK,
0 rows affected (0.11 sec) mysql > DELIMITER;
/ /

