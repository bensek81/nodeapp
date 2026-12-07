698

Tue Oct 12 2021 10:54:44 GMT+0100 (GMT+01:00)

 create stored procedure for error handling in msq server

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
GO

