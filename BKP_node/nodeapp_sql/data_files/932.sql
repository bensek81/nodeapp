932

Tue Oct 12 2021 10:55:09 GMT+0100 (GMT+01:00)

 drop index oracle

DROP INDEX index_name;
DECLARE index_not_exists EXCEPTION;
PRAGMA EXCEPTION_INIT (index_not_exists, -1418);
BEGIN EXECUTE IMMEDIATE 'DROP INDEX index_name';
EXCEPTION
WHEN index_not_exists THEN NULL;
END;

