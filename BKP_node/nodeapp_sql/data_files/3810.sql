3810

Tue Oct 12 2021 11:00:03 GMT+0100 (GMT+01:00)

 sql convert unix time to date

select
  FROM_UNIXTIME(UNIX_TIMESTAMP(), '%a %b %d %H:%i:%s UTC %Y');

