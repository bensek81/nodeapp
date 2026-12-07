3877

Tue Oct 12 2021 11:00:10 GMT+0100 (GMT+01:00)

 sql developer search all packages for text

SELECT
  name,
  line,
  text
FROM
  all_source
WHERE
  upper(text) like upper('%<<your_phrase>>%') escape '\'

