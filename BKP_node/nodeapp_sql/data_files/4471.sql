4471

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql random number for each row

SELECT
  FLOOR(RAND() * (b - a + 1)) + a;
ABS(CHECKSUM(NewId())) % 14

