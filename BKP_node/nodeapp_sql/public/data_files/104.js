104

Tue Oct 12 2021 09:53:43 GMT+0000 (temps universel coordonné)

 Find most frequent value in SQL column

SELECT `column`, COUNT(`column`) AS `value_occurrence`
FROM `my_table`
GROUP BY `column`
ORDER BY `value_occurrence`
DESC LIMIT 1;

