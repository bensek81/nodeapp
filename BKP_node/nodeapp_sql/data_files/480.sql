480

Tue Oct 12 2021 10:54:23 GMT+0100 (GMT+01:00)

 change magento database url usimg musql

UPDATE
  core_config_data
SET
  value = 'http://www.hypernode.com/'
WHERE
  path LIKE 'web/unsecure/base_url';
UPDATE
  core_config_data
SET
  value = 'https://www.hypernode.com/'
WHERE
  path LIKE 'web/secure/base_url';

