2723

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle current timestamp insert statement

--if you want to hardcode the time stamp:   insert into tablename (timestamp_value) values (TO_TIMESTAMP(:ts_val, 'YYYY-MM-DD HH24:MI:SS'));  --if you want the current time stamp to be inserted then:  insert into tablename (timestamp_value) values (CURRENT_TIMESTAMP);

