375

Tue Oct 12 2021 10:54:12 GMT+0100 (GMT+01:00)

 apex add months to date

SELECT
  sysdate + 1
FROM
  dual;
-- Tomorrow    12/01/2021 14:27:27 SELECT trunc(sysdate) + 1 FROM dual; 		-- Tomorrow    12/01/2021 00:00:00 SELECT sysdate + INTERVAL '20' DAY FROM DUAL;		-- 20 days ahead (other way) SELECT sysdate + 1 / 24 FROM dual;					-- 1 hour ahead SELECT sysdate + 1 / 24 / 60 FROM dual;				-- 1 minute ahead SELECT add_months(trunc(sysdate), 1) FROM dual;   	-- 1 month ahead (no time) SELECT trunc(sysdate) + 30 FROM dual;				-- 30 days ahead (no time) SELECT add_months(trunc(sysdate), +12*2) FROM dual;	-- 2 years ahead (no time)
(+ / -)(n)(d / w / m / y) - 1d
or + 1d date before
or after 1 day of the current date - 1w
or + 1w date before
or after 1 week of the current date + 2m date after two months of the current date date + ((365 / 12) * Number_months) / /
or DATE(
  YEAR(date) + FLOOR((MONTH (date) + 2 - 1) / 12),
  MOD(
    MONTH (date) + 2 - 1 + IF(
      DAY (date) > CASE
        (
          MOD(MONTH(date) + 2 - 1, 12) + 1,
          2,
          28,
          4,
          30,
          6,
          30,
          9,
          30,
          11,
          30,
          31
        ),
        1,
        0
      ),
      12
    ) + 1,
    IF(
      DAY(date) > CASE
        (
          MOD(MONTH(date) + 2 - 1, 12) + 1,
          2,
          28,
          4,
          30,
          6,
          30,
          9,
          30,
          11,
          30,
          31
        ),
        1,
        DAY(date)
      )
    )

