3701

Tue Oct 12 2021 10:59:52 GMT+0100 (GMT+01:00)

 soql  more than today

SELECT
  Date__c
FROM
  Object__c
WHERE
  Date__c < TODAY
ORDER BY
  Date__c DESC
LIMIT
  1

