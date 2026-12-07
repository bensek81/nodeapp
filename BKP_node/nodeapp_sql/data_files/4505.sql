4505

Tue Oct 12 2021 11:01:15 GMT+0100 (GMT+01:00)

 todate oracle

SELECT
  TO_DATE('5 Jan 2017', 'DD MON YYYY')
FROM
  dual;
---or---- INSERT INTO members(first_name, last_name, joined_date) VALUES('Laureen','Davidson', TO_DATE('Feb 01 2017','Mon DD YYYY'));
SELECT
  TO_DATE('21 12 2017', 'DD MM YYYY')
FROM
  dual;
---or---- INSERT INTO members(first_name, last_name, joined_date) VALUES('Laureen','Davidson', TO_DATE('2017/12/21','YYYY/MM/DD'));

