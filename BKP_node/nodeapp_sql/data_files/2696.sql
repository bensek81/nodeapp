2696

Tue Oct 12 2021 10:58:09 GMT+0100 (GMT+01:00)

 oracle create chain step

BEGIN DBMS_SCHEDULER.DEFINE_CHAIN_STEP (
  chain_name = > 'my_chain1',
  step_name = > 'my_step1',
  program_name = > 'my_program1'
);
DBMS_SCHEDULER.DEFINE_CHAIN_STEP (
  chain_name = > 'my_chain1',
  step_name = > 'my_step2',
  program_name = > 'my_chain2'
);
END;
BEGIN DBMS_SCHEDULER.CREATE_CHAIN (
  chain_name = > 'my_chain1',
  rule_set_name = > NULL,
  evaluation_interval = > NULL,
  comments = > 'My first chain'
);
END;

