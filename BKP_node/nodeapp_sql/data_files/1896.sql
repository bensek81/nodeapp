1896

Tue Oct 12 2021 10:56:48 GMT+0100 (GMT+01:00)

 mysql 1 hour ago

DELETE FROM
  wp_posts
WHERE
  post_date < DATE_SUB(NOW(), INTERVAL 1 HOUR)
  AND post_status = 'publish'

