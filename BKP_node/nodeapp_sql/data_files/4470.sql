4470

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql merge example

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
MERGE sales.category t USING sales.category_staging s ON (s.category_id = t.category_id)
WHEN MATCHED THEN
UPDATE
SET
  t.category_name = s.category_name,
  t.amount = s.amount
  WHEN NOT MATCHED BY TARGET THEN INSERT (category_id, category_name, amount)
VALUES
  (s.category_id, s.category_name, s.amount)
  WHEN NOT MATCHED BY SOURCE THEN DELETE;
MERGE LoginTypes T USING (
  SELECT
    'System' as Description
) S ON(S.Description = T.Description)
WHEN NOT MATCHED BY TARGET THEN INSERT(
  Description,
  CreatedTimestamp,
  LastUpdatedTimestamp
)
VALUES
('System', getdate(), getdate());

