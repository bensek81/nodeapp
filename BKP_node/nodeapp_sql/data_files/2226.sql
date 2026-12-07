2226

Tue Oct 12 2021 10:57:22 GMT+0100 (GMT+01:00)

 mysql into outfile with headers

SELECT
  *
FROM
  (
    SELECT
      'username',
      'email'
    UNION ALL
    (
      SELECT
        ` username `,
        ` email `,
        ` steam_id `
      FROM
        ` users `
      WHERE
        ` userna ` LIKE '%@temp%'
    )
  ) resulting_set INTO OUTFILE '/results/result.txt' FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"' LINES TERMINATED BY '\n';

