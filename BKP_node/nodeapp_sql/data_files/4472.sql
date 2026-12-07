4472

Tue Oct 12 2021 11:01:12 GMT+0100 (GMT+01:00)

 t-sql remove all non-alphanumeric characters from a string

Create Function [ dbo ].[ RemoveNonAlphaCharacters ] (@ Temp VarChar(1000)) Returns VarChar(1000) AS Begin Declare @ KeepValues as varchar(50)
Set
  @ KeepValues = '%[^a-z]%' While PatIndex(@ KeepValues, @ Temp) > 0
Set
  @ Temp = Stuff(@ Temp, PatIndex(@ KeepValues, @ Temp), 1, '') Return @ Temp
End

