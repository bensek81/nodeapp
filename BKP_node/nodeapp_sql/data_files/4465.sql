4465

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql check if data exists

if exists(
  select
    1
  from
    INFORMATION_SCHEMA.TABLES T
  where
    T.TABLE_NAME = 'Bookings'
) begin drop table Bookings
end GO create table Bookings(
  FlightID int identity(1, 1) primary key,
  TicketsMax int not null,
  TicketsBooked int not null
) GO insert Bookings(TicketsMax, TicketsBooked)
select
  1,
  0 insert Bookings(TicketsMax, TicketsBooked)
select
  2,
  2 insert Bookings(TicketsMax, TicketsBooked)
select
  3,
  1 GO
select
  *
from
  Bookings

