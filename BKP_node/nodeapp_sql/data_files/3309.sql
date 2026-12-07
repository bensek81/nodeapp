3309

Tue Oct 12 2021 10:59:13 GMT+0100 (GMT+01:00)

 postgresql remove not null constraint

alter table
  users
alter column
  email drop not null;
ads character varying(60) NOT NULL CHECK (ads <> '')

