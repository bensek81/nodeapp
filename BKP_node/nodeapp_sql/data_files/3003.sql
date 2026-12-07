3003

Tue Oct 12 2021 10:58:40 GMT+0100 (GMT+01:00)

 oracle to char number format percentage

-- Formatted SELECT decimal_column * 100 || '%' AS percentage FROM table_name; -- Rounded SELECT round(decimal_column * 100, 2) || '%' AS percentage FROM table_name; -- Value SELECT decimal_column * 100 AS percentage FROM table_name; SELECT TO_CHAR(decimal_column,'fm990D00','NLS_NUMERIC_CHARACTERS = ''.,''')  	FROM dual;

