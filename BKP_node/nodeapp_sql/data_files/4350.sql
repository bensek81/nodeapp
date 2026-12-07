4350

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where contains part of string

Declare @ mainString nvarchar(100) = 'Amit Kumar Yadav' ---Check here @mainString contains Amit or not, if it contains then retrun greater than 0 then print Find otherwise Not Find   if CHARINDEX('Amit',@mainString) > 0    begin      select 'Find' As Result   end   else       select 'Not Find' As Result
SELECT
  *
FROM
  mytable
WHERE
  column1 LIKE '%word1%'
  OR column1 LIKE '%word2%'
  OR column1 LIKE '%word3%' -- To find an exact string SELECT * FROM [table] WHERE [field] LIKE '%stringtosearchfor%'.

