2234

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql join same table multiple times group by

SELECT
  ticket.ticket_id,
  a1.attr_val AS attr_val1,
  a2.attr_val AS attr_val2,
  a3.attr_val AS attr_val3
FROM
  ticket
  LEFT JOIN attr a1 ON ticket.ticket_id = a1.ticket_id
  AND a1.attr_type = 1
  LEFT JOIN attr a2 ON ticket.ticket_id = a2.ticket_id
  AND a2.attr_type = 2
  LEFT JOIN attr a3 ON ticket.ticket_id = a3.ticket_id
  AND a3.attr_type = 3

