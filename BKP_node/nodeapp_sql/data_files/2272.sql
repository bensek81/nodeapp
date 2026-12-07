2272

Tue Oct 12 2021 10:57:26 GMT+0100 (GMT+01:00)

 mysql multiple primary keys

CREATE TABLE userdata (
  userid INT,
  userdataid INT,
  info char(200),
  primary key (userid, userdataid)
);

