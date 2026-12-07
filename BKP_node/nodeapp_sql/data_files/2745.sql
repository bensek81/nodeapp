2745

Tue Oct 12 2021 10:58:14 GMT+0100 (GMT+01:00)

 oracle drop chain step

BEGIN DBMS_SCHEDULER.DROP_CHAIN_STEP(CHAIN_NAME = > 'chain_name', STEP_NAME = > 'step_name');
END;
BEGIN DBMS_SCHEDULER.DROP_CHAIN (chain_name = > 'my_chain1', force = > TRUE);
END;

