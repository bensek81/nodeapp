640

Tue Oct 12 2021 10:54:39 GMT+0100 (GMT+01:00)

 create a db

CREATE DATABASE databasename;
# TO Create a DB: CREATE DATABASE < DB_NAME >;
# example: CREATE DATABASE MyDataBase;
# To Create a Table: CREATE TABLE < TB_NAME > (
  < Elem 0 > < Type_of_Elem created > < ADD_PROPRETIES >,
  # Don 't forget the comma   	...   	...   	...     <Elem n> <Type_of_Elem created> #last elems don' t need a comma
);
/*example : CREATE TABLE city (     id int  NOT NULL IDENTITY(1, 1),     city_name char(128)  NOT NULL,     lat decimal(9,6)  NOT NULL,     long decimal(9,6)  NOT NULL,     country_id int  NOT NULL,     CONSTRAINT city_pk PRIMARY KEY  (id) ); */

