3358

Tue Oct 12 2021 10:59:18 GMT+0100 (GMT+01:00)

 psql client write to bash variable

vartest = ` psql - X - A - d $ dbname - U $ username - h localhost - p 5432 - t - c "SELECT gid FROM testtable WHERE aid='1'" `

