2937

Tue Oct 12 2021 10:58:33 GMT+0100 (GMT+01:00)

 oracle sql all days except weekends

WHERE
  TO_CHAR(date_column, 'DY', 'NLS_DATE_LANGUAGE=AMERICAN') NOT IN ('SAT', 'SUN')

