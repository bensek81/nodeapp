1966

Tue Oct 12 2021 10:56:55 GMT+0100 (GMT+01:00)

 mysql cast null to string

# If you really must output every
values
  including the NULL ones
select
  IFNULL(prereq, "")
from
  test #
  OR,
  Coalesce will return the first non - null argument passed to it #
from
  left to right.If all arguemnts are null,
  it 'll return null, but we' re forcing an empty string there,
  so no null
values
  will be returned.SELECT COALESCE(prereq, '')
FROM
  test

