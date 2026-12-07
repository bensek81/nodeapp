3553

Tue Oct 12 2021 10:59:37 GMT+0100 (GMT+01:00)

 secondary index in cockroachDB

# This helps you understand Secondary index concept $ cat index_demo.sql DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT PRIMARY KEY,
  last_name STRING NOT NULL,
  first_name STRING NOT NULL,
  country STRING,
  city STRING
);
INSERT INTO
  users (id, last_name, first_name, country, city)
VALUES
  (1, 'Cross', 'William', 'USA', 'Jersey City'),
  (2, 'Seldess', 'Jesse', 'USA', 'New York'),
  (3, 'Hirata', 'Lauren', 'USA', 'New York'),
  (4, 'Cross', 'Zachary', 'USA', 'Seattle'),
  (
    5,
    'Shakespeare',
    'William',
    'UK',
    'Stratford-upon-Avon'
  );
$ clear $ cockroach sql --insecure < index_demo.sql   SELECT * FROM users; SHOW INDEXES FROM users; SELECT * FROM users WHERE id = 1; EXPLAIN SELECT * FROM users WHERE id = 1; EXPLAIN SELECT * FROM users WHERE last_name = 'Cross' AND first_name = 'William'; CREATE INDEX my_index ON users (last_name, first_name); SHOW INDEXES FROM users; EXPLAIN SELECT * FROM users WHERE last_name = 'Cross' AND first_name = 'William';

