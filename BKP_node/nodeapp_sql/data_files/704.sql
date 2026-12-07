704

Tue Oct 12 2021 10:54:45 GMT+0100 (GMT+01:00)

 create table in mysql mariadb primary key foreign key

CREATE TABLE IF NOT EXISTS ` scores ` (
  ` ID ` int(11) NOT NULL AUTO_INCREMENT,
  UserId int(11) NOT NULL,
  ` NICKNAME ` varchar(50) NOT NULL,
  ` HIGHSCORE ` int(11) NOT NULL,
  PRIMARY KEY (` ID `),
  FOREIGN KEY (UserId) REFERENCES USER(Id)
);

