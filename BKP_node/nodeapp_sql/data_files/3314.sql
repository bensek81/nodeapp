3314

Tue Oct 12 2021 10:59:13 GMT+0100 (GMT+01:00)

 postgresql resolv duplicate value violates unique constraint

SELECT setval(pg_get_serial_sequence('users', 'id'), coalesce(max(id)+1, 1), false) FROM users;

