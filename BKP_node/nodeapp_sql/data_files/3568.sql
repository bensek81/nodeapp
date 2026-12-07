3568

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select count concat string sql server

'Express 24: ' + CAST(
  (
    SELECT
      COUNT(Product)
    FROM
      [ DHL ].[ dbo ].[ F_SubBetsy ] (
        @ startdate,
        @ enddate,
        'EXPRESS EXPRESS 24',
        @ contract,
        @ account
      )
  ) as varchar(16)
) + '\r\nExpress 48: ' + (
  SEL...

