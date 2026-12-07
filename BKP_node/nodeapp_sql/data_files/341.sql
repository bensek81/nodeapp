341

Tue Oct 12 2021 10:54:08 GMT+0100 (GMT+01:00)

 alter table add check constraint oracle

ALTER TABLE
  suppliers
ADD
  CONSTRAINT check_supplier_name CHECK (supplier_name IN ('IBM', 'Microsoft', 'NVIDIA'));
ALTER TABLE
  table_name
ADD
  CONSTRAINT constraint_name CHECK (column_name condition) [ DISABLE ];

