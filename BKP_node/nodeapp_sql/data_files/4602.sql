4602

Tue Oct 12 2021 11:01:25 GMT+0100 (GMT+01:00)

 update table sql multiple set

-- CANT do multiple sets but can do case UPDATE table SET ID = CASE WHEN ID = 2555 THEN 111111259                WHEN ID = 2724 THEN 111111261               WHEN ID = 2021 THEN 111111263               WHEN ID = 2017 THEN 111111264          END WHERE ID IN (2555,2724,2021,2017)

