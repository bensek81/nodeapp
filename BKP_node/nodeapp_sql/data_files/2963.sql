2963

Tue Oct 12 2021 10:58:36 GMT+0100 (GMT+01:00)

 oracle sql log to console

set
  serveroutput on format wrapped;
begin DBMS_OUTPUT.put_line('simple comment');
end;
/ -- do something  begin     DBMS_OUTPUT.put_line('second simple comment'); end; /

