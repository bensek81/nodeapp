4731

Tue Oct 12 2021 11:01:37 GMT+0100 (GMT+01:00)

 wordpress sql change site url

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

