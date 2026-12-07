4313

Tue Oct 12 2021 11:00:54 GMT+0100 (GMT+01:00)

 sql trigger before delete

CREATE TRIGGER TRG_AUD_DEL ON yourTable FOR DELETE AS
INSERT INTO
  my_audit_table (col1, col2,...)
SELECT
  col1,
  col2...FROM DELETED

