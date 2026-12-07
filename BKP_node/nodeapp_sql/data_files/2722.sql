2722

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle current timestamp

-- In SESSION time zone SELECT current_timestamp FROM dual;     -- 2021-05-07 05:36:57.476000 SELECT current_timestamp(2) FROM dual;  -- 2021-05-07 05:36:57.470000 SELECT current_date FROM dual;          -- 2021-05-07 05:36:57 -- In SYSTEM on which database resides SELECT systimestamp FROM dual;          -- 2021-05-07 07:36:57.762000 +02:00 SELECT sysdate FROM dual;               -- 2021-05-07 07:36:57

