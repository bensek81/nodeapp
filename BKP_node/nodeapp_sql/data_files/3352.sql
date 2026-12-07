3352

Tue Oct 12 2021 10:59:17 GMT+0100 (GMT+01:00)

 procedures sql insert mysql

mysql > DELIMITER / /;
mysql > Create PROCEDURE insert_studentinfo(
  IN p_id int,
  IN p_name varchar(20),
  IN p_Address Varchar(20),
  IN p_subject Varchar(20)
) - > BEGIN - >
insert into
  student_info(id, name, address, subject)
values
  (p_id, p_name, p_address, p_subject);
- >
END / / Query OK,
0 rows affected (0.09 sec)

