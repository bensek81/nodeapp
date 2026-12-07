908

Tue Oct 12 2021 10:55:06 GMT+0100 (GMT+01:00)

 docker run postgres locally

$ docker run - d --name my_postgres -v my_dbdata:/var/lib/postgresql/data -p 54320:5432 postgres:11

