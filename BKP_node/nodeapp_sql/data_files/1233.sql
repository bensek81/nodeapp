1233

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to check all scheduled jobs in oracle

select
  owner as schema_name,
  job_name,
  job_style,
  case
    when job_type is null then 'PROGRAM'
    else job_type
  end as job_type,
  case
    when job_type is null then program_name
    else job_action
  end as job_action,
  start_date,
  case
    when repeat_interval is null then schedule_name
    else repeat_interval
  end as schedule,
  last_start_date,
  next_run_date,
  state
from
  sys.all_scheduler_jobs
order by
  owner,
  job_name;
Code has been copied

