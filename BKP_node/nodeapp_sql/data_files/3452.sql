3452

Tue Oct 12 2021 10:59:27 GMT+0100 (GMT+01:00)

 remove transient options sql wordpress

DELETE FROM
  ` wp_options `
WHERE
  ` option_name ` LIKE ('%\_transient\_%')

