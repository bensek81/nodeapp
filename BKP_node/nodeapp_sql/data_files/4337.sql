4337

Tue Oct 12 2021 11:00:56 GMT+0100 (GMT+01:00)

 sql use with to get value counts and percentages

SELECT
  event,
  count(event) as event_count,
  count(event) * 100.0 / (
    select
      count(*)
    from
      event_information
  ) as event_percent
FROM
  event_information
group by
  event

