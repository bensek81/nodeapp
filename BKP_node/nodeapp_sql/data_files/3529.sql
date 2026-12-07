3529

Tue Oct 12 2021 10:59:34 GMT+0100 (GMT+01:00)

 sample table creation in sql with data

CREATE TABLE table_name(
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  # String 255 chars max date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  longtext BLOB
);
CREATE TABLE recipe_ingredients (
  recipe_id int NOT NULL,
  ingredient_id INT NOT NULL,
  amount INT NOT NULL,
  PRIMARY KEY (recipe_id, ingredient_id)
);
INSERT INTO
  recipe_ingredients (recipe_id, ingredient_id, amount)
VALUES
  (1, 1, 1),
  (1, 2, 2),
  (1, 3, 2),
  (1, 4, 3),
  (1, 5, 1),
  (2, 3, 2),
  (2, 6, 1),
  (3, 5, 1),
  (3, 7, 2);
CREATE TABLE table_name (
  column1 datatype,
  column2 datatype,
  column3 datatype,
....
);

