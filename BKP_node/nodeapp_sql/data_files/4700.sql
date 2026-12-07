4700

Tue Oct 12 2021 11:01:34 GMT+0100 (GMT+01:00)

 where clause for child record apex

Select
  C1,
  C2
from
  A
where
  ID in (
    Select
      ParentId
    from
      B
    where
      Status__c = 'Completed'
  )
  and Id NOT IN (
    Select
      ParentId
    from
      Opportunity
    where
      Status__c <> 'Completed'
  )

