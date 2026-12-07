1140

Tue Oct 12 2021 10:55:30 GMT+0100 (GMT+01:00)

 getting next sequence value jpa postgress

@ Query(
  value = "SELECT nextval('item_id_seq')",
  nativeQuery = true
) Long getNextSeriesId();

