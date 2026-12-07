739

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 csv into data postgres

COPY table_name
FROM
  'C:\Users\Public\Documents\ert.txt' DELIMITER ',' CSV -- make sure to put the file in public folder in windows  -- Or temp folder in linux/mac  -- because it might ask for some permissions...
  copy table
from
  '/home/usama/Documents/columns_rearrange.csv' csv header;

