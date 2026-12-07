178

Tue Oct 12 2021 10:53:50 GMT+0100 (GMT+01:00)

 ORACLE SQL SUBSTR

-- ORACLE substr(string, start, [, length ]) SELECT substr('Hello World', 4, 5) FROM DUAL;       -- lo Wo SELECT substr('Hello World', 4) FROM DUAL;          -- lo World SELECT substr('Hello World', -3) FROM DUAL;         -- rld SELECT substr('Hello World', -3, 2) FROM DUAL;      -- rl
SUBSTR(string, start_position [, length ]) SUBSTR(string,: START_POS,: SUBSTR_LENGTH);
SELECT
  SUBSTR('ABCDEFG', 3, 4)
FROM
  DUAL;
--OUTPUT: CDEF
/*Using SUBSTR in Oracle (Example from hackerrank.com): */
/*Simple select query...*/
SELECT
  DISTINCT city
FROM
  station
  /*Using WHERE and SUBSTR to find (distinct) cities in station table that begin  as well as end with a vowel.*/
WHERE
  SUBSTR(city, 1, 1) IN ('A', 'E', 'I', 'O', 'U')
  AND substr(city, -1) IN ('a', 'e', 'i', 'o', 'u');
/*Parameters for SUBSTR (Substring) in order are as follows:  String, Start, Length.*/
-- ORACLE SQL - Get the 2 digits at the right end of a string SELECT SUBSTR('TN0001234567890345',-2) FROM DUAL;

