890

Tue Oct 12 2021 10:55:04 GMT+0100 (GMT+01:00)

 division by zero postgres

-- avoid division error in Postgres value/NULLIF(col, 0)  -- if col == 0, NULL will be returned value/COALESCE(NULLIF(col, 0), 1)  -- if col == 0, value will be returned
SELECT
  1.0 / NULLIF(column_that_may_be_zero, 0)

