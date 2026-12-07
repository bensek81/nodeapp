2749

Tue Oct 12 2021 10:58:15 GMT+0100 (GMT+01:00)

 oracle drop job

BEGIN dbms_scheduler.drop_job(job_name = > 'MY_JOB');
END;
DECLARE l_job_exists NUMBER;
BEGIN
SELECT
  count(*) INTO l_job_exists
FROM
  ALL_SCHEDULER_JOBS
WHERE
  JOB_NAME = 'job_name'
  AND OWNER = 'owner_name';
IF l_job_exists = 1 THEN dbms_scheduler.drop_job(job_name = > 'STATISTICS_COLUMNS_JOB');
END IF;
END;

