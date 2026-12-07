2941

Tue Oct 12 2021 10:58:34 GMT+0100 (GMT+01:00)

 oracle sql concatenate results into string

-- Concatenates results into one single varchar with separator SELECT LISTAGG(column_name, ',') WITHIN GROUP (ORDER BY column_name) FROM YOUR_TABLE;

