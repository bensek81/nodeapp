2936

Tue Oct 12 2021 10:58:33 GMT+0100 (GMT+01:00)

 oracle split string

-- Splits a comma separated string into rows SELECT regexp_substr('SARAH,JOE,PIMPO,LOUIS', '[^,]+', 1, LEVEL) FROM DUAL CONNECT BY regexp_substr('SARAH,JOE,PIMPO,LOUIS', '[^,]+', 1, LEVEL) IS NOT NULL;

