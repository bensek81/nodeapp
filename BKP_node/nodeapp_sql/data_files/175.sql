175

Tue Oct 12 2021 10:53:50 GMT+0100 (GMT+01:00)

 ORA-02293: unable to validate (GREENMILE.CK FIELD01) - check constraint violated

ALTER TABLE
  suppliers
ADD
  CONSTRAINT check_supplier_name CHECK (supplier_name IN ('IBM', 'Microsoft', 'NVIDIA'));

