1642

Tue Oct 12 2021 10:56:23 GMT+0100 (GMT+01:00)

 insert many to many sql

INSERT INTO
  persons (firstname, lastname)
VALUES
  ('John', 'Doe');
SET
  @ person_id = LAST_INSERT_ID();
INSERT IGNORE INTO properties (property)
VALUES
  ('property_A');
SET
  @ property_id = LAST_INSERT_ID();
INSERT INTO
  has_property (person_id, property_id)
VALUES
(@ person_id, @ property_id);
INSERT IGNORE INTO properties (property)
VALUES
  ('property_B');
SET
  @ property_id = LAST_INSERT_ID();
INSERT INTO
  has_property (person_id, property_id)
VALUES
(@ person_id, @ property_id);
INSERT IGNORE INTO properties (property)
VALUES
  ('property_C');
SET
  @ property_id = LAST_INSERT_ID();
INSERT INTO
  has_property (person_id, property_id)
VALUES
(@ person_id, @ property_id);

