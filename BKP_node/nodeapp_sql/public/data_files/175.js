175

Tue Oct 12 2021 09:53:50 GMT+0000 (temps universel coordonné)

 ORA-02293: unable to validate (GREENMILE.CK FIELD01) - check constraint violated

ALTER TABLE suppliers ADD CONSTRAINT check_supplier_name CHECK(supplier_name IN('IBM', 'Microsoft', 'NVIDIA'));

