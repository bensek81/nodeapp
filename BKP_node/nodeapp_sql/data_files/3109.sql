3109

Tue Oct 12 2021 10:58:51 GMT+0100 (GMT+01:00)

 plpgsql if statement

DO $ $ DECLARE a integer: = 10;
b integer: = 20;
BEGIN IF a > b THEN RAISE NOTICE 'a is greater than b';
END IF;
IF a < b THEN RAISE NOTICE 'a is less than b';
END IF;
IF a = b THEN RAISE NOTICE 'a is equal to b';
END IF;
END $ $;
if condition then statements;
else alternative - statements;
END if;

