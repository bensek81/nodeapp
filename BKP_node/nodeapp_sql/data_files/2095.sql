2095

Tue Oct 12 2021 10:57:09 GMT+0100 (GMT+01:00)

 mysql does sentence contain word

#
select
  rows
where
  myColumn has the actualy word (not just the string) # ie: the word has a space on one side of it
SELECT
  *
FROM
  myTable
WHERE
  myColumn like 'myWord'
  or myColumn like 'myWord %'
  or myColumn like '% myWord'
  or myColumn like '% myWord %';
SELECT
  *
FROM
  myTable
WHERE
  myColumn REGEXP '[[:<:]]myword[[:>:]]'

