1606

Tue Oct 12 2021 10:56:19 GMT+0100 (GMT+01:00)

 increase speed of like queries postgres

CREATE INDEX tbl_col_gin_trgm_idx ON tbl USING gin (col gin_trgm_ops);

