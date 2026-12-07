4318

Tue Oct 12 2021 11:00:54 GMT+0100 (GMT+01:00)

 sql try catch

BEGIN TRY
SELECT
  1 / 0 AS Error;
END TRY BEGIN CATCH
SELECT
  ERROR_NUMBER() AS ErrorNumber,
  ERROR_STATE() AS ErrorState,
  ERROR_SEVERITY() AS ErrorSeverity,
  ERROR_PROCEDURE() AS ErrorProcedure,
  ERROR_LINE() AS ErrorLine,
  ERROR_MESSAGE() AS ErrorMessage;
END CATCH;
/ / errror handeling in sql server CREATE PROC usp_divide(@ a decimal, @ b decimal, @ c decimal output) AS BEGIN BEGIN TRY
SET
  @ c = @ a / @ b;
END TRY BEGIN CATCH
SELECT
  ERROR_NUMBER() AS ErrorNumber,
  ERROR_SEVERITY() AS ErrorSeverity,
  ERROR_STATE() AS ErrorState,
  ERROR_PROCEDURE() AS ErrorProcedure,
  ERROR_LINE() AS ErrorLine,
  ERROR_MESSAGE() AS ErrorMessage;
END CATCH
END;
GO BEGIN TRY { sql_statement | statement_block }
END TRY BEGIN CATCH [ { sql_statement | statement_block } ]
END CATCH [;
] CREATE PROC usp_divide(@ a decimal, @ b decimal, @ c decimal output) AS BEGIN BEGIN TRY
SET
  @ c = @ a / @ b;
END TRY BEGIN CATCH
SELECT
  ERROR_NUMBER() AS ErrorNumber,
  ERROR_SEVERITY() AS ErrorSeverity,
  ERROR_STATE() AS ErrorState,
  ERROR_PROCEDURE() AS ErrorProcedure,
  ERROR_LINE() AS ErrorLine,
  ERROR_MESSAGE() AS ErrorMessage;
END CATCH
END;
GO

