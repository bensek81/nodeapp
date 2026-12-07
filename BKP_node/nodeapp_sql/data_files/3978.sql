3978

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql last 7 days

SELECT
  id,
  NewsHeadline as news_headline,
  NewsText as news_text,
  state CreatedDate as created_on
FROM
  News
WHERE
  CreatedDate >= DATEADD(day, -7, GETDATE())

