2400

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql set primary key

ALTER TABLE
  tableName MODIFY COLUMN id INT;
/* First you should drop auto increment */
ALTER TABLE
  tableName DROP PRIMARY KEY;
/* Dop primary key */
ALTER TABLE
  tableName
ADD
  PRIMARY KEY (new_id);
/* Set primary key to the new column */
ALTER TABLE
  tableName MODIFY COLUMN new_id INT AUTO_INCREMENT;
/* Set auto increment to the new primary key */
ALTER TABLE
  tbl_quiz_attempt_master DROP INDEX ` PRIMARY `;

