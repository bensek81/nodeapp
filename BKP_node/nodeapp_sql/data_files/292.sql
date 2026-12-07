292

Tue Oct 12 2021 10:54:02 GMT+0100 (GMT+01:00)

 add current timestamp in mysql

INSERT INTO
  servers (
    server_name,
    online_status,
    exchange,
    disk_space,
    network_shares,
    date_time
  )
VALUES
('m1', 'ONLINE', 'ONLINE', '100GB', 'ONLINE', now()) # Replace date_time with the column name you want to use to insert the time.

