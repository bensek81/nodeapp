2985

Tue Oct 12 2021 10:58:39 GMT+0100 (GMT+01:00)

 oracle substring

-- ORACLE substr(string, start, [, length ]) SELECT substr('Hello World', 4, 5) FROM DUAL;       -- lo Wo SELECT substr('Hello World', 4) FROM DUAL;          -- lo World SELECT substr('Hello World', -3) FROM DUAL;         -- rld SELECT substr('Hello World', -3, 2) FROM DUAL;      -- rl
SUBSTR("20190601", 0, 6) SUBSTR(string, start_position [, length ]) -- For Oracle only  -- syntax  SUBSTR(<main-string>,1,<number-of-characters>)  -- example  SUBSTR('Useless stuff',1,10) -- OUTPUT: Useless st  -- practical example SELECT SUBSTR('Useless stuff',1,10) FROM DUAL;
-- For Oracle only  -- syntax  SUBSTR(<main-string>,-<number-of-characters>)  -- example  SUBSTR('Useless stuff',-9) -- OUTPUT: ess stuff  -- practical example SELECT SUBSTR('Useless stuff',-9) FROM DUAL;
SUBSTR(string,: START_POS,: SUBSTR_LENGTH);
SELECT
  SUBSTR('ABCDEFG', 3, 4)
FROM
  DUAL;
--OUTPUT: CDEF

