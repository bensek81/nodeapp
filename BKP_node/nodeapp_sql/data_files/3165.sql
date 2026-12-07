3165

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres first value in gropby

try using "DISTINCT" instead of "GROUP BY",
then use the "PARTITION BY" clause inside the first_value.

