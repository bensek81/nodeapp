348

Tue Oct 12 2021 10:54:09 GMT+0100 (GMT+01:00)

 alter table add foreign key mysql

ALTER TABLE
  orders
ADD
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE
  table_name DROP CONSTRAINT fk_name;
-- On Create CREATE TABLE tableName (     ID INT,     SomeEntityID INT,     PRIMARY KEY (ID),     FOREIGN KEY (SomeEntityID)         REFERENCES SomeEntityTable(ID)         ON DELETE CASCADE );  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;     -- Add FK with a specific name  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD CONSTRAINT fk_name   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;
CREATE TABLE parent (id INT NOT NULL, PRIMARY KEY (id)) ENGINE = INNODB;
CREATE TABLE child (
  id INT,
  parent_id INT,
  INDEX par_ind (parent_id),
  FOREIGN KEY (parent_id) REFERENCES parent(id) ON DELETE CASCADE
) ENGINE = INNODB;
ALTER TABLE
  ` TABLE_NAME `
ADD
  COLUMN ` COLUMN_NAME ` BIGINT(20) UNSIGNED NULL DEFAULT NULL AFTER ` AFTER_COLUMN_NAME `,
ADD
  FOREIGN KEY ` FOREIGN_RELATION_NAME ` (` COLUMN_NAME `) REFERENCES ` FOREIGN_TABLE ` (` FOREIGN_COLUMN `) ON
UPDATE
SET
  NULL ON DELETE
SET
  NULL
ALTER TABLE
  tryholpz_demo07.core_modules
ADD
  COLUMN belongs_to_role INT,
ADD
  FOREIGN KEY core_modules(belongs_to_role) REFERENCES role_specific_modules_info(id) ON DELETE CASCADE

