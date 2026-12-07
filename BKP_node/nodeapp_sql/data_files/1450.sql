1450

Tue Oct 12 2021 10:56:02 GMT+0100 (GMT+01:00)

 how to remove characters from string  in mysql

# query
UPDATE
  tableName
SET
  columnName = REPLACE(
    columnName,
    'charactersToBeReplaced',
    'charactersToBeReplacedWith'
  );
# you can use like this
UPDATE
  student_enroll_data
SET
  student_name = REPLACE(student_name, '-gyg-', '');

