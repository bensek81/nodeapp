3046

Tue Oct 12 2021 10:58:45 GMT+0100 (GMT+01:00)

 order by desc postgres

SELECT
  TOP 1 *
FROM
  users
ORDER BY
  id desc;
SELECT
  select_list
FROM
  table_name
ORDER BY
  sort_expression1 [ ASC | DESC ],
...sort_expressionN [ ASC | DESC ];
Code language: SQL (Structured Query Language) (sql)
SELECT
  select_list
FROM
  table_name
ORDER BY
  sort_expression1 [ ASC | DESC ],
...sort_expressionN [ ASC | DESC ];

