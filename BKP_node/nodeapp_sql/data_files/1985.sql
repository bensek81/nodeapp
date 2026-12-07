1985

Tue Oct 12 2021 10:56:57 GMT+0100 (GMT+01:00)

 mysql check if lowercase

-- will detect all names that are not in uppercase SELECT      name, UPPER(name)  FROM table  WHERE      BINARY name <> BINARY UPPER(name) ;  -- will detect all names that are not in lowrcase SELECT      name, UPPER(name)  FROM table  WHERE      BINARY name <> BINARY LOWER(name) ;

