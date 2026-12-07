921

Tue Oct 12 2021 10:55:08 GMT+0100 (GMT+01:00)

 drop cascade

drop table if exists table_name cascade;
CREATE TABLE child_table (
  column1 datatype [ NULL | NOT NULL ],
  column2 datatype [ NULL | NOT NULL ],
...CONSTRAINT fk_name FOREIGN KEY (child_col1, child_col2,...child_col_n) REFERENCES parent_table (parent_col1, parent_col2,...parent_col_n) ON DELETE CASCADE [ ON
  UPDATE
    { NO ACTION | CASCADE |
  SET
    NULL |
  SET
    DEFAULT } ]
);
CREATE TABLE child (
  id INT,
  parent_id INT,
  INDEX par_ind (parent_id),
  FOREIGN KEY (parent_id) REFERENCES parent(id) ON DELETE CASCADE
) ENGINE = INNODB;

