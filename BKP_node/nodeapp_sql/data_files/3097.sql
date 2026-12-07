3097

Tue Oct 12 2021 10:58:50 GMT+0100 (GMT+01:00)

 pl sql cursor

FOR b IN (
  SELECT
    *
  FROM
    sometable
) LOOP < < do something b.somevalue > >
END LOOP;
FOR record_name IN cursor_name LOOP statement1;
statement2;
...
END LOOP;
/*Is abit complex*/
set
  serveroutput on;
Declare departmentName departments.department_name % Type;
countryName countries.country_name % Type;
countryName2 countries.country_name % Type;
cursor info2 is
select
  countries.country_name
from
  departments,
  countries,
  locations
where
  departments.location_id = locations.location_id
  and locations.country_id = countries.country_id
GROUP by
  countries.country_name;
cursor info is
select
  departments.department_name,
  countries.country_name
from
  departments,
  countries,
  locations
where
  departments.location_id = locations.location_id
  and locations.country_id = countries.country_id;
begin for rec2 in info2 loop countryName: = rec2.country_name;
dbms_output.put_line('Deparments in the ' | | countryName | | ' :' | | chr(13));
for rec in info loop departmentName: = rec.department_name;
countryName2: = rec.country_name;
if countryName2 = countryName then dbms_output.put_line('  ' | | departmentName);
end if;
end loop;
dbms_output.put_line('------------------------------------');
end loop;
end;

