3769

Tue Oct 12 2021 10:59:59 GMT+0100 (GMT+01:00)

 sql change column in existing table

'This adds ' NOT NULL ' to excisting column counting in the table mytable'
ALTER TABLE
  mytable
ALTER COLUMN
  counting INT NOT NULL;

