264

Tue Oct 12 2021 10:53:59 GMT+0100 (GMT+01:00)

 Write a PL/SQL to print even numbers upto 100.

Declare NUM1 number: = 0;
begin loop NUM1: = NUM1 + 2;
dbms_output.put_line (NUM1 | | ',');
exit
when NUM1 = 100;
end loop;
end;

