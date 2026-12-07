538

Tue Oct 12 2021 10:54:29 GMT+0100 (GMT+01:00)

 com.mysql.cj.exceptions.InvalidConnectionAttributeException more than one time zone. You must configure either the server or JD value if you want to utilize time zone support.

spring.datasource.url = jdbc: mysql: / / localhost / db_name ? useTimezone = true & serverTimezone = UTC

