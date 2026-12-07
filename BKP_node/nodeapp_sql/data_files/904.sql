904

Tue Oct 12 2021 10:55:06 GMT+0100 (GMT+01:00)

 docker create postgres db

$ docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 -d postgres
# inside Dockerfile COPY your_sql_file.sql / docker - entrypoint - initdb.d /

