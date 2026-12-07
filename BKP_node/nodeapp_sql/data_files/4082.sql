4082

Tue Oct 12 2021 11:00:31 GMT+0100 (GMT+01:00)

 sql rank

BY LOVE SINGH,
Here,
name
and id is the column name of the table tbltest.SELECT name,
RANK () OVER (
  ORDER BY
    id DESC
) price_rank
FROM
  tbltest;
-- Employees per department, ranked in salary order SELECT EMPNO,        DEPTNO,        SAL,        rank() OVER (PARTITION BY DEPTNO ORDER BY SAL) AS MYRANK FROM EMP;
SELECT
  *
FROM
  (
    SELECT
      product_id,
      product_name,
      brand_id,
      list_price,
      RANK () OVER (
        PARTITION BY brand_id
        ORDER BY
          list_price DESC
      ) price_rank
    FROM
      production.products
  ) t
WHERE
  price_rank <= 3;

