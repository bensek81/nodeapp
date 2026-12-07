4727

Tue Oct 12 2021 11:01:37 GMT+0100 (GMT+01:00)

 wordpress change url in database

UPDATE
  wp_options
SET
  option_value = replace(
    option_value,
    'http://www.oldurl',
    'http://www.newurl'
  )
WHERE
  option_name = 'home'
  OR option_name = 'siteurl';
UPDATE
  wp_posts
SET
  guid = replace(guid, 'http://www.oldurl', 'http://www.newurl');
UPDATE
  wp_posts
SET
  post_content = replace(
    post_content,
    'http://www.oldurl',
    'http://www.newurl'
  );
UPDATE
  wp_postmeta
SET
  meta_value = replace(
    meta_value,
    'http://www.oldurl',
    'http://www.newurl'
  );
# Check your table prefix # Change all the tables
UPDATE
  wp_options
SET
  option_value = replace(option_value, 'oldurl.com', 'newurl.com')
WHERE
  option_name = 'home'
  OR option_name = 'siteurl';
UPDATE
  wp_posts
SET
  guid = replace(guid, 'oldurl.com', 'newurl.com');
UPDATE
  wp_posts
SET
  post_content = replace(post_content, 'oldurl.com', 'newurl.com');
UPDATE
  wp_postmeta
SET
  meta_value = replace(meta_value, 'oldurl.com', 'newurl.com');
options table 1.siteurl 2.home # # # # # # # #
OR # # # # # # # # / /
Add
  to top of wp - config.php define('WP_HOME', 'http://example.com');
define('WP_SITEURL', 'http://example.com');

