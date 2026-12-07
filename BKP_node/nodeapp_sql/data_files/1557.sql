1557

Tue Oct 12 2021 10:56:14 GMT+0100 (GMT+01:00)

 identity insert is set to off

SET
  IDENTITY_INSERT sometableWithIdentity ON INSERT sometableWithIdentity (IdentityColumn, col2, col3,...)
VALUES
  (AnIdentityValue, col2value, col3value,...)
SET
  IDENTITY_INSERT sometableWithIdentity OFF
SET
  IDENTITY_INSERT tbl_content ON
SET
  IDENTITY_INSERT [ [ database_name.] schema_name.] table_name { ON | OFF }

