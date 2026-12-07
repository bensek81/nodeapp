219

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL Update

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  employees
SET
  address = '1300 Carter St',
  city = 'San Jose',
  postalcode = 95125,
  region = 'CA'
WHERE
  employeeID = 3;
Mit UPATE werden Datenwerte in der Datenbank aktualisiert.Nach Bed & uuml;
rfnis k & ouml;
nnen auch mehrere Datens & auml;
tze auf einmal ver & auml;
ndert werden.Mit
WHERE
  werden nur bestimmte Datens & auml;
tze zu aktualisiert.UPDATE suppliers
SET
  supplier_id = 50,
  supplier_name = 'Apple',
  city = 'Cupertino'
WHERE
  supplier_name = 'Google';
Updates existing data in a table.Example: Updates the mileage
and serviceDue
values
  for a vehicle with an id of 45 in the cars table.UPDATE cars
SET
  mileage = 23500,
  serviceDue = 0
WHERE
  id = 45;
/*Swap f to m and m to f*/
UPDATE
  salary
SET
  sex = CASE
    sex
    WHEN 'm' THEN 'f'
    ELSE 'm'
  END;
UPDATE
  computer
SET
  cores = { },
  cpu_speed = { },
  ram = { },
  cost = { }
WHERE
  name = '{}'

