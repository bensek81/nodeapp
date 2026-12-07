2204

Tue Oct 12 2021 10:57:20 GMT+0100 (GMT+01:00)

 mysql if statement in where clause

SELECT
  ` id `,
  ` naam `
FROM
  ` klanten `
WHERE
  IF(` email ` ! = '', ` email `, ` email2 `) LIKE '%@domain.nl%'

