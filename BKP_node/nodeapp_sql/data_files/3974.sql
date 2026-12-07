3974

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql join on comma separated field

SELECT
  *
FROM
  ` TABLE1 `
  JOIN ` TABLE2 ` ON ` TABLE1 `.` id ` = ` TABLE2 `.` COMMA_SEPERATED_COLUMN `
  AND ` TABLE2 `.` COMMA_SEPERATED_COLUMN ` REGEXP "(^|,)SPECIFIC_ID(,|$)" # # # # # # # # # # # # # #
  OR # # # # # # # # # # # # # # # # # # # # # # #
SELECT
  *
FROM
  table1
  LEFT JOIN table2 ast ON ast.nodeid = c_NodeId
  AND ',' + ast.GroupNames + ',' LIKE '%,' + table1.GroupAlphabet + ',%';
select
  SM.ROLLNO,
  SM.NAME,
  SM.ADDRESS,
  (
    select
      ',' + CM.CourseName
    from
      dbo.CourseMaster as CM
    where
      ',' + SM.Course + ',' like '%,' + CM.CourseId + ',%' for xml path(''),
      type
  ).value('substring(text()[1], 2)', 'varchar(max)') as Course
from
  dbo.StudentMaster as SM;

