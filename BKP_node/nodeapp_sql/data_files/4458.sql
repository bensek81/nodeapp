4458

Tue Oct 12 2021 11:01:10 GMT+0100 (GMT+01:00)

 switch plsql

/*in plsql you can do the switch construct by using the case construct that you usually use in queries but with the difference that you should specify  "END CASE" at the end*/
CASE
  some_variable
  when 'value_1' then --some code     	dbms_output.put_line('lalala'); 	when 'value_2' then         --some code     	dbms_output.put_line('dadada');     else         --some code     	dbms_output.put_line('dududu'); END CASE;

