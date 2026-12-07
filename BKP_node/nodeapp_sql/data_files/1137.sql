1137

Tue Oct 12 2021 10:55:30 GMT+0100 (GMT+01:00)

 get year from date postgres

SELECT
  EXTRACT(
    YEAR
    FROM
      column_date
  );
select
  extract(
    year
    from
      your_column
  )
from
  your_table;

