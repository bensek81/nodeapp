3764

Tue Oct 12 2021 10:59:58 GMT+0100 (GMT+01:00)

 sql cast

-- Specifically for Oracle  -- EXAMPLE CAST('732.98' AS INT)  /* SYNTAX CAST(<value_to_cast> AS <data_type_to_cast_to>) */
CAST('2006-04-25T15:50:59.997' AS date) AS Date,
CAST('2006-04-25T15:50:59.997' AS time) AS Time,
CAST('2006-04-25T15:50:59.997' AS datetime) AS Datetime,
DECLARE @ counter INT = 0 DECLARE @ date DATETIME = '2006-12-30 00:38:54.840' CREATE TABLE # dateFormats (dateFormatOption int, dateOutput nvarchar(40)) WHILE (@ counter <= 150) BEGIN BEGIN TRY
INSERT INTO
  # dateFormats
SELECT
  CONVERT(nvarchar, @ counter),
  CONVERT(nvarchar, @ date, @ counter)
SET
  @ counter = @ counter + 1
END TRY BEGIN CATCH;
SET
  @ counter = @ counter + 1 IF @ counter >= 150 BEGIN BREAK
END
END CATCH
END
SELECT
  *
FROM
  # dateFormats

