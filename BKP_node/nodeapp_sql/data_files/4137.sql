4137

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select most frequent value in column

SELECT
  col,
  COUNT(col) AS value_occurrence
FROM
  m_table
GROUP BY
  col
ORDER BY
  value_occurrence DESC
LIMIT
  1;
-- Oracle <= 11g SELECT * FROM (SELECT col, COUNT(col) AS value_occurrence FROM m_table GROUP BY col ORDER BY value_occurrence DESC) WHERE rownum = 1;

