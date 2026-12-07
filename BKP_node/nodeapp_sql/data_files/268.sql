268

Tue Oct 12 2021 10:54:00 GMT+0100 (GMT+01:00)

 Your password does not satisfy the current policy requirements

mysql >
SET
  GLOBAL validate_password.policy = LOW;
SHOW VARIABLES LIKE 'validate_password%';
UNINSTALL COMPONENT 'file://component_validate_password';

