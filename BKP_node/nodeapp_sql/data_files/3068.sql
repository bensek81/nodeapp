3068

Tue Oct 12 2021 10:58:47 GMT+0100 (GMT+01:00)

 pg restore: error: input file appears to be a text format dump. Please use psql.

psql - Umyuser db_development < postgres_db.du pg_restore --verbose --clean --no-acl --no-owner --host localhost --dbname my-destination-database /tmp/db.dump

