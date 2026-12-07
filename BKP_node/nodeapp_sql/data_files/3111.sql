3111

Tue Oct 12 2021 10:58:51 GMT+0100 (GMT+01:00)

 plsql add check TWO VALUES

ALTER TABLE
  suppliers
ADD
  CONSTRAINT check_supplier_name CHECK (supplier_name IN ('IBM', 'Microsoft', 'NVIDIA'));

