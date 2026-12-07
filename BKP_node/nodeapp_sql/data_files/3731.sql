3731

Tue Oct 12 2021 10:59:55 GMT+0100 (GMT+01:00)

 sql add statement access

INSERT INTO
  tblProducts (ProductName, CategoryDescription, UnitPrice)
VALUES
  ('Support Renewal', 'Multi-User', 99);
PARAMETERS LastDateToKeep DateTime;
INSERT INTO
  tblContactEventsHistory (
    ContactID,
    ContactDateTime,
    ContactEventType,
    ContactNotes
  )
SELECT
  tblContactEvents.ContactID,
  tblContactEvents.ContactDateTime,
  tlkpContactEventTypes.ContactEventTypeDescription,
  tblContactEvents.ContactNotes
FROM
  tlkpContactEventTypes
  INNER JOIN (
    tblContactEvents
    LEFT JOIN tblContactEventsHistory ON (
      tblContactEvents.ContactID = tblContactEventsHistory.ContactID
    )
    AND (
      tblContactEvents.ContactDateTime = tblContactEventsHistory.ContactDateTime
    )
  ) ON tlkpContactEventTypes.ContactEventTypeID = tblContactEvents.ContactEventTypeID
WHERE
  (
    tblContactEvents.ContactDateTime < [ LastDateToKeep ]
  )
  AND (tblContactEventsHistory.ContactID Is Null);

