3176

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres join

SELECT
  *
FROM
  weather
  INNER JOIN cities ON (weather.city = cities.name);
-- This is in postgreSQL  -- We have tableA and tableB, x is primary key in tableA and also -- a foreign key in tableB as y SELECT * FROM tableA JOIN tableB ON tableA.x = tableB.y;  -- This will select all the columns from both tables that share a key

