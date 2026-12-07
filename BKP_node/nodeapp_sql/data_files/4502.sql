4502

Tue Oct 12 2021 11:01:15 GMT+0100 (GMT+01:00)

 to date oracle with time

-- TO_TIMESTAMP(date_string,'YYYY-MM-DD HH24:MI:SS') SELECT TO_TIMESTAMP('2021-02-21 23:12:01','YYYY-MM-DD HH24:MI:SS') FROM DUAL;
SELECT
  TO_DATE('5 Jan 2017', 'DD MON YYYY')
FROM
  dual;
---or---- INSERT INTO members(first_name, last_name, joined_date) VALUES('Laureen','Davidson', TO_DATE('Feb 01 2017','Mon DD YYYY'));

