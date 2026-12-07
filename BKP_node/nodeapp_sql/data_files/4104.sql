4104

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql run multiple updates in one query

UPDATE
  table_name
SET
  field_name = case
    field_name2
    when 'value' then 'change_to'
    when 'value2' then 'change_to2'
  end

