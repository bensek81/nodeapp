2836

Tue Oct 12 2021 10:58:23 GMT+0100 (GMT+01:00)

 oracle list duplicates

SELECT
  f.*,
  COUNT(*) OVER (PARTITION BY fruit_name, color) c
FROM
  fruits f;

