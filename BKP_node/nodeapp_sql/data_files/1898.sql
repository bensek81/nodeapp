1898

Tue Oct 12 2021 10:56:48 GMT+0100 (GMT+01:00)

 mysql 5.6 hierarchical recursive query

select
  id,
  name,
  parent_id
from
  (
    select
      *
    from
      products
    order by
      parent_id,
      id
  ) products_sorted,
  (
    select
      @ pv: = '19'
  ) initialisation
where
  find_in_set(parent_id, @ pv)
  and length(@ pv: = concat(@ pv, ',', id))

