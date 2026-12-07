1006

Tue Oct 12 2021 10:55:16 GMT+0100 (GMT+01:00)

 find and replace database table phpmyadmin

update
  TABLE_NAME
set
  FIELD_NAME = replace(FIELD_NAME, 'Text to find', 'text to replace with');

