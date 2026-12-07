4027

Tue Oct 12 2021 11:00:25 GMT+0100 (GMT+01:00)

 sql or

Used alongside
WHERE
  to include data
  when either condition is true.Example: Returns users that live in either Sheffield
  or Manchester.SELECT *
FROM
  users
WHERE
  city = 'Sheffield'
  OR 'Manchester';

