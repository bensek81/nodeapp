1069

Tue Oct 12 2021 10:55:23 GMT+0100 (GMT+01:00)

 generate random & unique mysql string

DO
SELECT
  LEFT(UUID(), 8) INTO @ var;
INSERT INTO
  col (@ var);
WHILE there_is_a_unique_constraint_violation

