4100

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql roll up rows into columns

SELECT
  SS.SEC_NAME,
  STUFF(
    (
      SELECT
        '; ' + US.USR_NAME
      FROM
        USRS US
      WHERE
        US.SEC_ID = SS.SEC_ID
      ORDER BY
        USR_NAME FOR XML PATH('')
    ),
    1,
    1,
    ''
  ) [ SECTORS / USERS ]
FROM
  SALES_SECTORS SS
GROUP BY
  SS.SEC_ID,
  SS.SEC_NAME
ORDER BY
  1

