2239

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql last date

-- Max date for each model: SELECT model, max(date) FROM models GROUP BY model; -- All models matching the max date of the entire table: SELECT model, date FROM models WHERE date IN (SELECT max(date) FROM models); -- Same with model details: SELECT d.model, d.date, d.color, d.etc FROM models d WHERE d.date IN (SELECT max(d2.date) FROM models d2 WHERE d2.model=d.model); -- Faster with MySQL 8.0+ SELECT model, date, color, etc FROM (SELECT model, date, color, etc,    max(date) OVER (PARTITION BY model) max_date FROM models) predoc  WHERE date=max_date;

