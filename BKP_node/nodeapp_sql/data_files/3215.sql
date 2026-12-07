3215

Tue Oct 12 2021 10:59:02 GMT+0100 (GMT+01:00)

 postgresql add leading zeros

SELECT
  lpad(42:: text, 4, '0')

