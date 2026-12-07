2606

Tue Oct 12 2021 10:57:59 GMT+0100 (GMT+01:00)

 ora-06502: pl/sql: numeric or value error: character string buffer too small

ORA -06502: PL / SQL: numeric
or value error: character string buffer too small.Cause: Variable length into clause v_variable1 is 5 character
where
  output that trying to store in that variable is more than 5 character which cause the error.Solution: Increase the length of the variable v_variable1.

