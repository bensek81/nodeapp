2006

Tue Oct 12 2021 10:56:59 GMT+0100 (GMT+01:00)

 mysql concatenate select results

SELECT
  person_id,
  GROUP_CONCAT(hobbies SEPARATOR ', ')
FROM
  peoples_hobbies
GROUP BY
  person_id;

