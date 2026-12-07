4098

Tue Oct 12 2021 11:00:32 GMT+0100 (GMT+01:00)

 sql right characters

-- For Oracle only  -- syntax  SUBSTR(<main-string>,-<number-of-characters>)  -- example  SUBSTR('Useless stuff',-9) -- OUTPUT: ess stuff  -- practical example SELECT SUBSTR('Useless stuff',-9) FROM DUAL;

