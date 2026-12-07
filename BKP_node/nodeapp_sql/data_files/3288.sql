3288

Tue Oct 12 2021 10:59:11 GMT+0100 (GMT+01:00)

 postgresql like case-insensitive

using ILIKE instead of LIKE -- Postgresql case insensitive: SELECT * FROM people WHERE name ILIKE 'JOHN' -- John -- JOHN -- john

