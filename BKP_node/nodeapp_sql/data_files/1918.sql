1918

Tue Oct 12 2021 10:56:50 GMT+0100 (GMT+01:00)

 mysql add foreign key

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
CREATE TABLE products(
  productId INT AUTO_INCREMENT PRIMARY KEY,
  productName varchar(100) not null,
  categoryId INT NOT NULL,
  CONSTRAINT fk_category FOREIGN KEY (categoryId) REFERENCES categories(categoryId) ON
  UPDATE
    CASCADE ON DELETE CASCADE
) ENGINE = INNODB;
INSERT INTO
  joke(joke_text, joke_date, author_id)
VALUES
  (
    & lsquo;
Humpty Dumpty had a great fall.& rsquo;
,
& lsquo;
1899 & ndash;
03 & ndash;
13 & rsquo;
,
(
  SELECT
    id
  FROM
    author
  WHERE
    author_name = & lsquo;
Famous Anthony & rsquo;
)
);

