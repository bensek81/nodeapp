1030

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 first letter capital in mysql query

UPDATE
  tb_Company
SET
  CompanyIndustry = CONCAT(
    UCASE(LEFT(CompanyIndustry, 1)),
    LCASE(SUBSTRING(CompanyIndustry, 2))
  );
select
  initcap("hometown") hometown,
  is the column name
FROM
  benn.college_football_players

