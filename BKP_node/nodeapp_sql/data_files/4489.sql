4489

Tue Oct 12 2021 11:01:13 GMT+0100 (GMT+01:00)

 there can be only one auto column and it must be defined as a key

CREATE TABLE book (
  id INT AUTO_INCREMENT NOT NULL,
  accepted_terms BIT(1) NOT NULL,
  accepted_privacy BIT(1) NOT NULL,
  primary key (id)
) ENGINE = InnoDB DEFAULT CHARSET = latin1;

