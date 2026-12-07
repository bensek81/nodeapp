595

Tue Oct 12 2021 10:54:34 GMT+0100 (GMT+01:00)

 convert sql server guid to varbinary

select
  cast(hashbytes('md5', 'foo') as uniqueidentifier)

