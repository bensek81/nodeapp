1979

Tue Oct 12 2021 10:56:56 GMT+0100 (GMT+01:00)

 mysql cheat sheet

MySQL cheatsheet,
in pdf format:
) - > https: / / buggyprogrammer.com / mysql - cheatsheet - pdf / # Finding Data Queries #
SELECT
: used to
select
  data
from
  a database
SELECT
  *
FROM
  table_name;
# DISTINCT: filters away duplicate
values
  and returns rows of specified column
SELECT
  DISTINCT column_name;
#
WHERE
: used to filter records / rows
SELECT
  column1,
  column2
FROM
  table_name
WHERE
  condition;
SELECT
  *
FROM
  table_name
WHERE
  condition1
  AND condition2;
SELECT
  *
FROM
  table_name
WHERE
  condition1
  OR condition2;
SELECT
  *
FROM
  table_name
WHERE
  NOT condition;
SELECT
  *
FROM
  table_name
WHERE
  condition1
  AND (
    condition2
    OR condition3
  );
SELECT
  *
FROM
  table_name
WHERE
  EXISTS (
    SELECT
      column_name
    FROM
      table_name
    WHERE
      condition
  );
#
ORDER BY
: used to sort the result -
set
  in ascending
  or descending order
SELECT
  *
FROM
  table_name
ORDER BY
  column;
SELECT
  *
FROM
  table_name
ORDER BY
  column DESC;
SELECT
  *
FROM
  table_name
ORDER BY
  column1 ASC,
  column2 DESC;
SELECT
  TOP: used to specify the number of records to return
from
  top of table
SELECT
  TOP number columns_names
FROM
  table_name
WHERE
  condition;
SELECT
  TOP percent columns_names
FROM
  table_name
WHERE
  condition;
# Not all database systems support
SELECT
  TOP.The MySQL equivalent is the
LIMIT
  clause
SELECT
  column_names
FROM
  table_name
LIMIT
  offset, count;
# LIKE: operator used in a
WHERE
  clause to search for a specific pattern in a column # % (percent sign) is a wildcard character that represents zero,
  one,
  or multiple characters # _ (underscore) is a wildcard character that represents a single character
SELECT
  column_names
FROM
  table_name
WHERE
  column_name LIKE pattern;
LIKE & lsquo;
a % & rsquo;
# (
  find any
  values
    that start with & ldquo;
a & rdquo;
) LIKE & lsquo;
% a & rsquo;
# (
  find any
  values
    that
end with & ldquo;
a & rdquo;
) LIKE & lsquo;
%
or % & rsquo;
# (
  find any
  values
    that have & ldquo;
or & rdquo;
in any position
) LIKE & lsquo;
_r % & rsquo;
# (
  find any
  values
    that have & ldquo;
r & rdquo;
in the second position
) LIKE & lsquo;
a_ % _ % & rsquo;
# (
  find any
  values
    that start with & ldquo;
a & rdquo;
and are at least 3 characters in length
) LIKE & lsquo;
[ a - c ] % & rsquo;
# (
  find any
  values
    starting with & ldquo;
a & rdquo;
,
& ldquo;
b & rdquo;
,
or & ldquo;
c & rdquo;
# See more in the source link
SELECT
  *
FROM
  table;
SELECT
  *
FROM
  table1,
  table2;
SELECT
  field1,
  field2
FROM
  table1,
  table2;
SELECT
...FROM...WHERE condition
SELECT
...FROM...WHERE condition GROUPBY field;
SELECT
...FROM...WHERE condition GROUPBY field
HAVING
  condition2;
SELECT
...FROM...WHERE condition
ORDER BY
  field1,
  field2;
SELECT
...FROM...WHERE condition
ORDER BY
  field1,
  field2 DESC;
SELECT
...FROM...WHERE condition
LIMIT
  10;
SELECT
  DISTINCT field1
FROM
...SELECT DISTINCT field1,
  field2
FROM
...INSERT INTO users (
    first_name,
    last_name,
    email,
    password,
    location,
    dept,
    is_admin,
    register_date
  )
values
  (
    'Fred',
    'Smith',
    'fred@gmail.com',
    '123456',
    'New York',
    'design',
    0,
    now()
  ),
  (
    'Sara',
    'Watson',
    'sara@gmail.com',
    '123456',
    'New York',
    'design',
    0,
    now()
  ),
  (
    'Will',
    'Jackson',
    'will@yahoo.com',
    '123456',
    'Rhode Island',
    'development',
    1,
    now()
  ),
  (
    'Paula',
    'Johnson',
    'paula@yahoo.com',
    '123456',
    'Massachusetts',
    'sales',
    0,
    now()
  ),
  (
    'Tom',
    'Spears',
    'tom@yahoo.com',
    '123456',
    'Massachusetts',
    'sales',
    0,
    now()
  );

