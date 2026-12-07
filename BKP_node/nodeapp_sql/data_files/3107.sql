3107

Tue Oct 12 2021 10:58:51 GMT+0100 (GMT+01:00)

 plpgsql coalesce equivalent for empty string

COALESCE(NULLIF(col1, ''), 'none');

