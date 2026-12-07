4479

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t sql null or empty string

select
  *
from
  vendor
where
  isnull(vendor_email, '') = '' IF ISNULL(@ param)
  OR @ param = '' THEN doSomething...

