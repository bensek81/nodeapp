4450

Tue Oct 12 2021 11:01:09 GMT+0100 (GMT+01:00)

 substring mysql

mysql >
SELECT
  SUBSTRING('Quadratically', 5);
- > 'ratically' mysql >
SELECT
  SUBSTRING(
    'foobarbar'
    FROM
      4
  );
- > 'barbar' mysql >
SELECT
  SUBSTRING('Quadratically', 5, 6);
- > 'ratica' mysql >
SELECT
  SUBSTRING('Sakila', -3);
- > 'ila' mysql >
SELECT
  SUBSTRING('Sakila', -5, 3);
- > 'aki' mysql >
SELECT
  SUBSTRING(
    'Sakila'
    FROM
      -4 FOR 2
  );
- > 'ki' mysql >
SELECT
  SUBSTRING('w3resource', 4, 3);
+ -----------------------------+ | SUBSTRING('w3resource',4,3) | +-----------------------------+ | eso                         |  +-----------------------------+ 1 row in set (0.00 sec)

