1161

Tue Oct 12 2021 10:55:32 GMT+0100 (GMT+01:00)

 group concat mysql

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
GROUP_CONCAT(artists.artistname SEPARATOR '----') GROUP_CONCAT(eng_category_name SEPARATOR ',') as eng_category_name
SELECT
  emp_id,
  fname,
  lname,
  dept_id,
  GROUP_CONCAT (strength) as "strengths"
FROM
  employee
group by
  emp_id;
GROUP_CONCAT(expr);

