413

Tue Oct 12 2021 10:54:16 GMT+0100 (GMT+01:00)

 begin transaction in sql

BEGIN TRANSACTION [ Tran1 ] BEGIN TRY
INSERT INTO
  [ Test ].[ dbo ].[ T1 ] ([ Title ], [ AVG ])
VALUES
  ('Tidd130', 130),
  ('Tidd230', 230)
UPDATE
  [ Test ].[ dbo ].[ T1 ]
SET
  [ Title ] = N 'az2',
  [ AVG ] = 1
WHERE
  [ dbo ].[ T1 ].[ Title ] = N 'az' COMMIT TRANSACTION [ Tran1 ]
END TRY BEGIN CATCH ROLLBACK TRANSACTION [ Tran1 ]
END CATCH --Applies to SQL Server and Azure SQL Database   BEGIN { TRAN | TRANSACTION }        [ { transaction_name | @tran_name_variable }         [ WITH MARK [ 'description' ] ]       ]   [ ; ]

