2572

Tue Oct 12 2021 10:57:56 GMT+0100 (GMT+01:00)

 node and mysql like

return db.query(
  `
  SELECT
    *
  FROM
    user
  WHERE
    fullname LIKE N '%${data.fullname}%'
  ORDER BY
    create_time DESC
  LIMIT
    ?, ? `, [ data.start, data.limit ], callback
);

