4536

Tue Oct 12 2021 11:01:18 GMT+0100 (GMT+01:00)

 tsql goup by clause in merge statement

MERGE dbo.MyTarget targ USING (
  SELECT
...FROM dbo.MySource
  GROUP BY
.....
) src ON (
  targ.Identifier = src.Identifier
  AND targ.Name = src.ConstituentName
  AND targ.Ticker = src.ConstituentTicker
  AND (
    targ.CUSIP = src.CUSIP
    OR targ.ISIN = src.ISIN
    OR targ.SEDOL = src.SEDOL
  )
)
WHEN MATCHED THEN -- update values ;

