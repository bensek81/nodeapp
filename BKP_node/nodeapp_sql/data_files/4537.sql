4537

Tue Oct 12 2021 11:01:18 GMT+0100 (GMT+01:00)

 tsql join multiple record in one string

-- Concatenates results into one single varchar with separator SELECT LISTAGG(column_name, ',') WITHIN GROUP (ORDER BY column_name) FROM YOUR_TABLE;
Select
  CountryName
from
  Application.Countries Declare @ val Varchar(MAX);
Select
  @ val = COALESCE(@ val + ', ' + CountryName, CountryName)
From
  Application.Countries
Select
  @ val;

