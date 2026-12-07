3605

Tue Oct 12 2021 10:59:42 GMT+0100 (GMT+01:00)

 select query in sql for multiple values

SELECT
  *
FROM
  dbo.FeedBackMaster
WHERE
  Comment = 'Bad'
  or Comment = 'Not satisfy'
  or Comment = 'Disaster';

