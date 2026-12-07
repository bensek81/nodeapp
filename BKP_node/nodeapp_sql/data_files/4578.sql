4578

Tue Oct 12 2021 11:01:22 GMT+0100 (GMT+01:00)

 update foreign key value in mysql

-- On Create CREATE TABLE tableName (     ID INT,     SomeEntityID INT,     PRIMARY KEY (ID),     FOREIGN KEY (SomeEntityID)         REFERENCES SomeEntityTable(ID)         ON DELETE CASCADE );  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;     -- Add FK with a specific name  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD CONSTRAINT fk_name   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;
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

