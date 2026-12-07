2782

Tue Oct 12 2021 10:58:18 GMT+0100 (GMT+01:00)

 oracle function return

CREATE
OR REPLACE FUNCTION to_date_check_null(dateString IN VARCHAR2, dateFormat IN VARCHAR2) RETURN DATE IS BEGIN IF dateString IS NULL THEN return NULL;
ELSE return to_date(dateString, dateFormat);
END IF;
END;

