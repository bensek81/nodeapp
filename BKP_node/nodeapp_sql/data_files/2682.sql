2682

Tue Oct 12 2021 10:58:07 GMT+0100 (GMT+01:00)

 oracle compile whole schema

-- Compiles all objects of a schema BEGIN 	-- compile_all: true compiles all, false compiles invalid objects only 	DBMS_UTILITY.compile_schema(schema => 'My_SCHEMA', compile_all => true); END;

