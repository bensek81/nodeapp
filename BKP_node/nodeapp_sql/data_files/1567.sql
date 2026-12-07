1567

Tue Oct 12 2021 10:56:15 GMT+0100 (GMT+01:00)

 if not exists insert sql

IF NOT EXISTS (
  SELECT
    *
  FROM
    EmailsRecebidos
  WHERE
    De = @ _DE
    AND Assunto = @ _ASSUNTO
    AND Data = @ _DATA
) BEGIN
INSERT INTO
  EmailsRecebidos (De, Assunto, Data)
VALUES
  (@ _DE, @ _ASSUNTO, @ _DATA)
END

