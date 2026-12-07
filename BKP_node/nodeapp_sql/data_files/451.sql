451

Tue Oct 12 2021 10:54:20 GMT+0100 (GMT+01:00)

 can you use a where clause for a child query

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

