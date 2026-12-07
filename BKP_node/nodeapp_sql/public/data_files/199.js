199

Tue Oct 12 2021 09:53:53 GMT+0000 (temps universel coordonné)

 SQL: merging multiple row data in string

DECLARE @Names VARCHAR(8000) SELECT @Names = COALESCE(@Names + ', ', '') + ISNULL(Name, 'N/A') FROM People

