1287

Tue Oct 12 2021 10:55:45 GMT+0100 (GMT+01:00)

 how to create a table structure from another table in mysql

CREATE TABLE new_tbl LIKE orig_tbl;
/ / (creates an empty table only definition is same.) CREATE TABLE artists_and_works
SELECT
  artist.name,
  COUNT(work.artist_id) AS number_of_works
FROM
  artist
  LEFT JOIN work ON artist.id = work.artist_id
GROUP BY
  artist.id;
Press CTRL + C to copy CREATE TABLE new_tbl [ AS ]
SELECT
  *
FROM
  orig_tbl;

