3125

Tue Oct 12 2021 10:58:52 GMT+0100 (GMT+01:00)

 postegresql delete

DELETE FROM
  films
WHERE
  producer_id IN (
    SELECT
      id
    FROM
      producers
    WHERE
      name = 'foo'
  );

