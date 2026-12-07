3800

Tue Oct 12 2021 11:00:02 GMT+0100 (GMT+01:00)

 sql constraint check value in list

ALTER TABLE
  < table >
ADD
  CONSTRAINT chk_val CHECK (col in ('yes', 'no', 'maybe')) CREATE TABLE test(
    _id BIGINT PRIMARY KEY NOT NULL,
    decision NVARCHAR(5),
    CHECK (decision in ('yes', 'no', 'maybe'))
  );

