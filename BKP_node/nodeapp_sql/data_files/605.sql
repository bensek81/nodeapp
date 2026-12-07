605

Tue Oct 12 2021 10:54:35 GMT+0100 (GMT+01:00)

 copy data from one postgres container to another

docker exec - t your - db - container pg_dumpall - c - U postgres > dump_ ` date + % d - % m - % Y "_" % H_ % M_ % S `.sql cat your_dump.sql | docker exec - i your - db - container psql - U postgres

