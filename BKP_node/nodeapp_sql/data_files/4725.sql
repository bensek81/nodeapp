4725

Tue Oct 12 2021 11:01:37 GMT+0100 (GMT+01:00)

 wordpress address url accidentally changed

USE wp_database_name
UPDATE
  wp_options
SET
  option_value = "new_value"
WHERE
  option_name = "siteurl";
UPDATE
  wp_options
SET
  option_value = "new_value"
WHERE
  option_name = "home";
/ / wp - content / theme_name / functions.php update_option('siteurl', 'new_value');
update_option('home', 'new_value');
/ / wp - config.php define('WP_HOME', 'new_value');
define('WP_SITEURL', 'new_value');

