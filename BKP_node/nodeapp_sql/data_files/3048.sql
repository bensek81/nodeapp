3048

Tue Oct 12 2021 10:58:45 GMT+0100 (GMT+01:00)

 order by ip address sql

SELECT
  ip_address
FROM
  ip
ORDER BY
  INET_ATON(ip_address)

