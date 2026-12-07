2824

Tue Oct 12 2021 10:58:22 GMT+0100 (GMT+01:00)

 oracle last day of month

-- Oracle: First day of previous year SELECT trunc(add_months(sysdate, -12), 'YEAR') FROM DUAL;
-- Last day of current month SELECT trim(to_date(last_day(sysdate), 'DD/MM/YYYY')) AS LASTDAY FROM DUAL;

