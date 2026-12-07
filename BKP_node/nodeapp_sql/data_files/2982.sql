2982

Tue Oct 12 2021 10:58:38 GMT+0100 (GMT+01:00)

 oracle start job

BEGIN DBMS_SCHEDULER.RUN_JOB(
  JOB_NAME = > 'scheme.job_name',
  USE_CURRENT_SESSION = > FALSE
);
END;

