2892

Tue Oct 12 2021 10:58:29 GMT+0100 (GMT+01:00)

 oracle right characters

-- For Oracle only  -- syntax  SUBSTR(<main-string>,-<number-of-characters>)  -- example  SUBSTR('Useless stuff',-9) -- OUTPUT: ess stuff  -- practical example SELECT SUBSTR('Useless stuff',-9) FROM DUAL;

