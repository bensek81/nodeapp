1546

Tue Oct 12 2021 10:56:13 GMT+0100 (GMT+01:00)

 how to write if case in select query in select statement

SELECT
  player_name,
  CASE
    WHEN year = 'FR'
    AND position = 'WR' THEN 'frosh_wr'
    ELSE NULL
  END AS sample_case_statement
FROM
  benn.college_football_players

