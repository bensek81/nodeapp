593

Tue Oct 12 2021 10:54:34 GMT+0100 (GMT+01:00)

 convert rows to string sql server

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

