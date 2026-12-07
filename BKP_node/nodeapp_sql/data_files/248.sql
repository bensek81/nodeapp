248

Tue Oct 12 2021 10:53:58 GMT+0100 (GMT+01:00)

 TSQL Insert

INSERT INTO
  TABLE_NAME [ (column1, column2, column3,...columnN) ]
VALUES
  (value1, value2, value3,...valueN);
INSERT INTO
  users (first_name, last_name, address, email)
VALUES
  (
    & lsquo;
Tester & rsquo;
,
& lsquo;
Jester & rsquo;
,
& lsquo;
123 Fake Street,
Sheffield,
United Kingdom & rsquo;
,
& lsquo;
test @ lukeharrison.dev & rsquo;
);

