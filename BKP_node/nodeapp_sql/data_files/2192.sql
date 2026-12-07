2192

Tue Oct 12 2021 10:57:19 GMT+0100 (GMT+01:00)

 mysql group concat

SELECT
  GROUP_CONCAT(
    DISTINCT categories
    ORDER BY
      categories ASC SEPARATOR ' '
  )
FROM
  table mysql >
select
  Id,
  group_concat(Name SEPARATOR ',') as GroupConcatDemo
from
  GroupConcatenateDemo - >
group by
  Id;
GROUP_CONCAT(eng_category_name SEPARATOR ',') as eng_category_name GROUP_CONCAT(expr);
/* By deafult separe itens by "," */
group_concat(p.nameItem) as listProdItem
/* Used <br> to list itens one below the other in HTML page */
group_concat(p.nameItem separator '<br>') as listProdItem
SELECT
  li.client_id,
  group_concat(
    li.percentage
    ORDER BY
      li.views ASC
  ) AS views,
  group_concat(
    li.percentage
    ORDER BY
      li.percentage ASC
  )
FROM
  li
GROUP BY
  client_id

