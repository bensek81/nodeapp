4395

Tue Oct 12 2021 11:01:03 GMT+0100 (GMT+01:00)

 sqlite select split string

-- using your data table assuming that b3 is suppose to be b2  WITH split(one, many, str) AS (     SELECT one, '', many||',' FROM data     UNION ALL SELECT one,     substr(str, 0, instr(str, ',')),     substr(str, instr(str, ',')+1)     FROM split WHERE str !='' ) SELECT one, many FROM split WHERE many!='' ORDER BY one;  a|a1 a|a2 a|a3 b|b1 b|b2 c|c2 c|c1

