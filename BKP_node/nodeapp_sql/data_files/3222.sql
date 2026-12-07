3222

Tue Oct 12 2021 10:59:03 GMT+0100 (GMT+01:00)

 postgresql backup and restore globals and data

$ pg_dump - U postgres - h localhost - p 5433 --clean --file=sandbox.sql sandbox $ pg_dumpall -U postgres -h localhost -p 5433 --clean --globals-only --file=globals.sql
$ psql - U postgres - h localhost - p 5433 < globals.sql $ psql - U postgres - h localhost - p 5433 < sandbox.sql

