4729

Tue Oct 12 2021 11:01:37 GMT+0100 (GMT+01:00)

 wordpress database query change url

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

