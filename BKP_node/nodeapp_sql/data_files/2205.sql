2205

Tue Oct 12 2021 10:57:20 GMT+0100 (GMT+01:00)

 mysql ifnull

# # syntax:
SELECT
  IFNULL(col_with_null_value, default_value);
# # you can see the result
select
  with the string NA
where
  the document is null:
SELECT
  IFNULL(user_document_id, 'NA');
IF condition1 THEN statements;
ELSEIF condition2 THEN # OPTIONAL statements;
ELSE # OPTIONAL statements;
END IF;
SELECT
  contactname,
  IFNULL(bizphone, homephone) phone
FROM
  contacts;
IFNULL(MAX(EMAIL), "example@google.com") as email

