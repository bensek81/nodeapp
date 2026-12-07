3266

Tue Oct 12 2021 10:59:08 GMT+0100 (GMT+01:00)

 postgresql get difference between two dates

select
  EXTRACT(
    EPOCH
    FROM
      now() - (now() - INTERVAL '5 HOUR')
  ) / 3600 -- it will return 5
select
  age('2010-04-01', '2012-03-05'),
  date_part('year', age('2010-04-01', '2012-03-05')),
  date_part('month', age('2010-04-01', '2012-03-05')),
  date_part('day', age('2010-04-01', '2012-03-05'));
-- Difference between Dec 30, 2011 08:54:55 and  Dec 30, 2011 08:56:10 in minutes   SELECT (DATE_PART('day', '2011-12-30 08:56:10'::timestamp - '2011-12-30 08:54:55'::timestamp) * 24 * 60 +                 DATE_PART('hour', '2011-12-30 08:56:10'::timestamp - '2011-12-30 08:54:55'::timestamp)) * 60 +                DATE_PART('minute', '2011-12-30 08:56:10'::timestamp - '2011-12-30 08:54:55'::timestamp);   -- Result: 1     -- Time only   SELECT DATE_PART('hour', '08:56:10'::time - '08:54:55'::time) * 60 +               DATE_PART('minute', '08:56:10'::time - '08:54:55'::time);   -- Result: 1

