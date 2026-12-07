963

Tue Oct 12 2021 10:55:12 GMT+0100 (GMT+01:00)

 else if sql server

IF (Expression 1) BEGIN Statement 1;
END
ELSE IF (Expression 2) BEGIN Statement 2;
END..........ELSE BEGIN Default Statement;
END IF Boolean_expression BEGIN -- Statement block executes when the Boolean expression is TRUE END ELSE BEGIN     -- Statement block executes when the Boolean expression is FALSE END
SELECT
  CASE
    WHEN A + B > C
    AND B + C > A
    AND A + C > B THEN CASE
      WHEN A = B
      AND B = C THEN 'Equilateral'
      WHEN A = B
      OR B = C
      OR A = C THEN 'Isosceles'
      ELSE 'Scalene'
    END
    ELSE 'Not A Triangle'
  END
FROM
  TRIANGLES;
IF 1 = 1
SELECT
  1
  ELSE
SELECT
  0 -- returns 1  -- Definition IF Boolean_expression         { sql_statement | statement_block }    [ ELSE         { sql_statement | statement_block } ]

