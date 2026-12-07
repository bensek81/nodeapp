3267

Tue Oct 12 2021 10:59:08 GMT+0100 (GMT+01:00)

 postgresql get difference in hours between two dates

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
CREATE
OR REPLACE FUNCTION DateDiff (units VARCHAR(30), start_t TIME, end_t TIME) RETURNS INT AS $ $ DECLARE diff_interval INTERVAL;
diff INT = 0;
BEGIN -- Minus operator for TIME returns interval 'HH:MI:SS'        diff_interval = end_t - start_t;        diff = DATE_PART('hour', diff_interval);        IF units IN ('hh', 'hour') THEN        RETURN diff;      END IF;        diff = diff * 60 + DATE_PART('minute', diff_interval);        IF units IN ('mi', 'n', 'minute') THEN         RETURN diff;      END IF;        diff = diff * 60 + DATE_PART('second', diff_interval);        RETURN diff;    END;    $$ LANGUAGE plpgsql;

