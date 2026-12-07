2282

Tue Oct 12 2021 10:57:27 GMT+0100 (GMT+01:00)

 mysql on delete set null

SET
  foreign_key_checks = 0;
UPDATE
  languages
SET
  id = 'xyz'
WHERE
  id = 'abc';
UPDATE
  categories_languages
SET
  language_id = 'xyz'
WHERE
  language_id = 'abc';
SET
  foreign_key_checks = 1;
FOREIGN KEY (child_col1, child_col2,...child_col_n) REFERENCES parent_table (parent_col1, parent_col2,...parent_col_n) ON DELETE
SET
  NULL [ ON
UPDATE
  { NO ACTION | CASCADE |
SET
  NULL |
SET
  DEFAULT } ]

