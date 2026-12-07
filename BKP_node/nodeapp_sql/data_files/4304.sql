4304

Tue Oct 12 2021 11:00:53 GMT+0100 (GMT+01:00)

 sql to char

TO_CHAR(sysdate, 'YYYY-MM-DD')
/*TO_CHAR Format Specifiers  YYYY			4-digit year YY				2-digit year MON				Abbreviated month (Jan - Dec) MONTH			Month name (January - December) MM				Month (1 - 12) DY				Abbreviated day (Sun - Sat) DD				Day (1 - 31) HH24			Hour (0 - 23) HH or HH12		Hour (1 - 12) MI				Minutes (0 - 59) SS				Seconds (0 - 59)*/
SELECT
  TO_CHAR(sysdate, 'YYYY-MM-DD')
FROM
  dual;

