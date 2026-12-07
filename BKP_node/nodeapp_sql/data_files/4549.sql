4549

Tue Oct 12 2021 11:01:19 GMT+0100 (GMT+01:00)

 typeorm raw sql

const rawData = await manager.query(
  `
  SELECT
    *
  FROM
    USERS `
);

