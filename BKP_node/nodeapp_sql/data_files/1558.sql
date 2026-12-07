1558

Tue Oct 12 2021 10:56:14 GMT+0100 (GMT+01:00)

 identity insert on sql server

SET
  IDENTITY_INSERT sometableWithIdentity ON INSERT sometableWithIdentity (IdentityColumn, col2, col3,...)
VALUES
  (AnIdentityValue, col2value, col3value,...)
SET
  IDENTITY_INSERT sometableWithIdentity OFF

