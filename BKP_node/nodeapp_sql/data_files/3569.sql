3569

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select count distinct multiple columns sql server

SELECT
  COUNT(
    DISTINCT (CHECKSUM(DocumentId, DocumentSessionId)) + CHECKSUM(REVERSE(DocumentId), REVERSE(DocumentSessionId))
  )
FROM
  DocumentOutPutItems

