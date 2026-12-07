3172

Tue Oct 12 2021 10:58:57 GMT+0100 (GMT+01:00)

 postgres how to add field created at

ALTER TABLE
  customers
ADD
  COLUMN contact_name VARCHAR NOT NULL;
CREATE TABLE my_table (
  id serial NOT NULL,
  user_name text,
  created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP / / here
)

