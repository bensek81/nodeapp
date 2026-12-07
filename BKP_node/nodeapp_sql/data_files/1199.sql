1199

Tue Oct 12 2021 10:55:36 GMT+0100 (GMT+01:00)

 how to add boolean column in postgresql

ALTER TABLE users   ADD COLUMN "priv_user" BOOLEAN DEFAULT FALSE; 
PostgreSQL supports a single Boolean data type: BOOLEAN that can have three values: true , false and NULL . PostgreSQL uses one byte for storing a boolean value in the database. The BOOLEAN can be abbreviated as BOOL .

