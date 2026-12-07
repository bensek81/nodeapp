4252

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select record with max id

select
  ID,
  ProductCatId,
  ProductCode,
  Price
from
  (
    select
      ID,
      ProductCatId,
      ProductCode,
      Price,
      row_number() over (
        partition by ProductCatId
        order by
          ID desc
      ) as rn
    from
      myTable
  ) as t
where
  t.rn = 1

