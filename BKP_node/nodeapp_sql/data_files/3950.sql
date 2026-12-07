3950

Tue Oct 12 2021 11:00:18 GMT+0100 (GMT+01:00)

 sql in array query

$ ids =
join("','", $ galleries);
$ sql = "SELECT * FROM galleries WHERE id IN ('$ids')";

