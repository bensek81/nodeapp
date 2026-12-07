2164

Tue Oct 12 2021 10:57:16 GMT+0100 (GMT+01:00)

 mysql get domain from url

SUBSTRING_INDEX(
  SUBSTRING_INDEX(
    SUBSTRING_INDEX(SUBSTRING_INDEX(target_url, '/', 3), '://', -1),
    '/',
    1
  ),
  '?',
  1
) AS domain

