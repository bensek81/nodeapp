2671

Tue Oct 12 2021 10:58:06 GMT+0100 (GMT+01:00)

 oracle character index

-- EXAMPLE select  	'0004V0' as TESTER 	, INSTR('0004V0','V') -- OUTPUT: 5 	, INSTR('0004V0','0') -- OUTPUT: 1 	, INSTR('0004V0','0',4) -- OUTPUT: 6 from DUAL;  -- SYNTAX INSTR(/*Main string*/, /*substring*/, /*start index*/)

