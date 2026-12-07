504

Tue Oct 12 2021 10:54:25 GMT+0100 (GMT+01:00)

 check constraint to check if date greater than todays date

ALTER TABLE
  donation
ADD
  CONSTRAINT chk_date CHECK (ddate >= CURRENT_DATE);

